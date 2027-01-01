import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { PASTA_DIRECTUS, RAIZ } from './config.mjs'
import { sincronizar } from './sincronizar.mjs'

const CONTEUDO = ['src/data/blog', 'public/blog']
/** Ramos de onde se publica, e o que cada um atualiza. */
const RAMOS = { main: 'site oficial', blog: 'link de prévia' }

/** O build usa o Node; se o computador não tiver, vale o que veio com o painel. */
const NODE = ['node-win-x64', 'node-linux-x64'].map((p) => path.join(PASTA_DIRECTUS, 'node_modules', p, 'bin'))
const CAMINHO = process.env.PATH || process.env.Path || ''
const AMBIENTE = { ...process.env, PATH: [CAMINHO, ...NODE].join(path.delimiter) }
if (process.platform === 'win32') delete AMBIENTE.Path

function rodar(comando, args, { mostrar = false } = {}) {
  const r = spawnSync(comando, args, {
    cwd: RAIZ,
    encoding: 'utf8',
    env: AMBIENTE,
    stdio: mostrar ? 'inherit' : 'pipe',
    // No Windows, bun e bunx podem ser arquivos .cmd, que só abrem pelo shell
    shell: process.platform === 'win32' && comando.startsWith('bun'),
  })
  if (r.error) throw r.error
  if (r.status !== 0) {
    throw new Error(`Falhou: ${comando} ${args.join(' ')}\n${r.stderr || r.stdout || ''}`)
  }
  return (r.stdout || '').trim()
}
const git = (...args) => rodar('git', args)

/** Impede que código ainda não terminado vá ao ar junto com um artigo. */
function conferirRepositorio() {
  const ramo = git('branch', '--show-current')
  if (!RAMOS[ramo]) {
    throw new Error(`A pasta está no ramo "${ramo}". Volte com: git switch main`)
  }
  git('pull', '--rebase', '--autostash', 'origin', ramo)
  const pendentes = git('log', '--name-only', '--format=', `origin/${ramo}..HEAD`)
    .split('\n')
    .filter((f) => f && !CONTEUDO.some((c) => f.startsWith(`${c}/`)))
  if (pendentes.length) {
    throw new Error('Há commits de código ainda não enviados. Rode "git push" antes de publicar.')
  }
  return ramo
}

let wranglerPendente = false

/** Copia o conteúdo do painel, monta o site e envia. Devolve uma frase com o resultado. */
export async function publicar(config, { permitirVazio = false, semEnviar = false } = {}) {
  const ramo = semEnviar ? null : conferirRepositorio()
  const total = await sincronizar(config, { permitirVazio })
  if (semEnviar) return `Conteúdo copiado, com ${total} artigos. Confira com: bun dev`

  if (git('status', '--porcelain', '--', ...CONTEUDO)) {
    rodar('bun', ['run', 'build']) // se o site quebrar, nada é enviado
    git('add', '-A', '--', ...CONTEUDO)
    git('commit', '-m', 'Atualiza o blog pelo painel', '--', ...CONTEUDO)
  }
  const enviar = git('rev-list', '--count', `origin/${ramo}..HEAD`) !== '0'
  if (enviar) {
    git('push', 'origin', ramo)
    wranglerPendente = config.publicarCom === 'wrangler'
  }
  if (wranglerPendente) {
    rodar('bunx', ['wrangler', 'deploy'], { mostrar: true })
    wranglerPendente = false
  }
  return enviar ? `Enviado (${total} artigos no blog). O ${RAMOS[ramo]} atualiza em 1 ou 2 minutos.` : 'Nada mudou.'
}
