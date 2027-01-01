// Cria no Directus o que faltar do desenho em colecoes.mjs e coloca o conteúdo inicial.
// Pode rodar sempre: o que já existe é mantido, e o conteúdo nunca é sobrescrito.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { PASTA_DIRECTUS, api } from './config.mjs'
import { COLECOES, COLUNAS, ORDEM_LISTA, PASTAS, RELACOES } from './colecoes.mjs'

/** Guarda a versão do desenho já aplicada, para não desfazer ajustes feitos à mão no painel. */
const MARCA = path.join(PASTA_DIRECTUS, 'database', '.desenho')
const VERSAO = createHash('sha256').update(JSON.stringify([COLECOES, PASTAS, COLUNAS])).digest('hex')

const PASTA_INICIAL = path.join(PASTA_DIRECTUS, 'inicial')

async function enviarFoto(config, arquivo, descricao) {
  const form = new FormData()
  form.append('title', descricao)
  form.append('description', descricao)
  const bytes = readFileSync(path.join(PASTA_INICIAL, arquivo))
  form.append('file', new Blob([bytes], { type: 'image/webp' }), arquivo)
  const r = await fetch(`${config.url}/files`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.token}` },
    body: form,
  })
  if (!r.ok) throw new Error(`Não enviou a imagem ${arquivo}: ${await r.text()}`)
  return (await r.json()).data.id
}

async function colocarConteudo(config, { collection }, inicial) {
  const itens = await Promise.all(
    (inicial[collection] || []).map(async ({ foto_arquivo, ...item }) =>
      foto_arquivo && existsSync(path.join(PASTA_INICIAL, foto_arquivo))
        ? { ...item, foto: await enviarFoto(config, foto_arquivo, item.foto_descricao) }
        : item,
    ),
  )
  if (itens.length) await api(config, `/items/${collection}`, { method: 'POST', body: itens })
}

/** Ajusta rótulos, dicas e opções de campos já criados, sem tocar no conteúdo. */
async function atualizarAparencia(config, colecao) {
  const { collection, meta, fields } = colecao
  await api(config, `/collections/${collection}`, { method: 'PATCH', body: { meta } })
  const existentes = new Map(
    (await api(config, `/fields/${collection}`)).map((f) => [f.field, f]),
  )
  for (const [i, f] of fields.entries()) {
    const novo = { ...f, meta: { ...f.meta, sort: i + 1 } }
    if (existentes.has(f.field)) {
      await api(config, `/fields/${collection}/${f.field}`, { method: 'PATCH', body: { meta: novo.meta } })
    } else {
      await api(config, `/fields/${collection}`, { method: 'POST', body: novo })
    }
  }

  // Campo que saiu do desenho some do formulário, mas o dado é preservado
  for (const campo of existentes.keys()) {
    if (!fields.some((f) => f.field === campo)) {
      await api(config, `/fields/${collection}/${campo}`, { method: 'PATCH', body: { meta: { hidden: true } } })
    }
  }
}

/** Devolve os nomes das coleções criadas agora. */
export async function configurar(config) {
  const existentes = new Set((await api(config, '/collections')).map((c) => c.collection))
  const completo = COLECOES.every((c) => existentes.has(c.collection))
  if (completo && existsSync(MARCA) && readFileSync(MARCA, 'utf8') === VERSAO) return []

  for (const pasta of PASTAS) {
    if (!existentes.has(pasta.collection)) await api(config, '/collections', { method: 'POST', body: pasta })
  }

  const inicial = JSON.parse(readFileSync(path.join(PASTA_INICIAL, 'conteudo.json'), 'utf8'))
  const criadas = []
  for (const colecao of COLECOES) {
    if (existentes.has(colecao.collection)) {
      await atualizarAparencia(config, colecao)
      continue
    }
    const fields = colecao.fields.map((f, i) => ({ ...f, meta: { ...f.meta, sort: i + 1 } }))
    await api(config, '/collections', { method: 'POST', body: { ...colecao, fields } })
    criadas.push(colecao)
  }

  const relacoes = new Set((await api(config, '/relations')).map((r) => `${r.collection}.${r.field}`))
  for (const relacao of RELACOES) {
    if (!relacoes.has(`${relacao.collection}.${relacao.field}`)) {
      await api(config, '/relations', { method: 'POST', body: relacao })
    }
  }

  // Colunas padrão das listas; a visão que cada pessoa arrumar para si continua valendo.
  const visoes = await api(config, '/presets?limit=-1&fields=collection&filter[user][_null]=true')
  const comVisao = new Set(visoes.map((v) => v.collection))
  for (const [collection, colunas] of Object.entries(COLUNAS)) {
    if (comVisao.has(collection)) continue
    const colecao = COLECOES.find((c) => c.collection === collection)
    await api(config, '/presets', {
      method: 'POST',
      body: {
        collection,
        layout: 'tabular',
        layout_query: {
          tabular: {
            fields: colunas.map(([campo]) => campo),
            sort: ORDEM_LISTA[collection] || [colecao.meta.sort_field],
            page: 1,
          },
        },
        layout_options: { tabular: { widths: Object.fromEntries(colunas) } },
      },
    })
  }

  // Só coleções recém-criadas recebem conteúdo: o que for apagado no painel não volta.
  for (const colecao of criadas) await colocarConteudo(config, colecao, inicial)

  if (criadas.length) {
    await api(config, '/settings', {
      method: 'PATCH',
      body: { project_name: 'Delta.io', default_language: 'pt-BR' },
    })
  }
  writeFileSync(MARCA, VERSAO)
  return criadas.map((c) => c.meta.translations[0].translation)
}
