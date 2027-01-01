// Desenho do painel: coleções e campos do Directus, divididos em blocos.
const nome = (translation, extra = {}) => [{ language: 'pt-BR', translation, ...extra }]
const lista = (valores) => valores.map(([value, text]) => ({ value, text }))

const campo = (field, type, rotulo, meta = {}, schema = {}) => ({
  field,
  type,
  schema,
  meta: { interface: 'input', width: 'full', ...meta, translations: nome(rotulo) },
})
const linha = (field, rotulo, meta, schema) =>
  campo(field, 'string', rotulo, { options: { trim: true }, ...meta }, schema)
const escolha = (field, rotulo, valores, padrao, meta) =>
  campo(
    field,
    'string',
    rotulo,
    {
      interface: 'select-dropdown',
      display: 'labels',
      display_options: { choices: lista(valores) },
      options: { choices: lista(valores) },
      width: 'half',
      required: true,
      ...meta,
    },
    { default_value: padrao, is_nullable: false },
  )

/** Bloco do formulário: junta campos do mesmo assunto sob um título que abre e fecha. */
const bloco = (field, rotulo, headerIcon, campos) => [
  {
    field: `bloco_${field}`,
    type: 'alias',
    schema: null,
    meta: {
      interface: 'group-detail',
      special: ['alias', 'no-data', 'group'],
      width: 'full',
      options: { start: 'open', headerIcon },
      translations: nome(rotulo),
    },
  },
  ...campos.map((c) => ({ ...c, meta: { ...c.meta, group: `bloco_${field}` } })),
]

const CATEGORIAS = [
  'Setor público',
  'Desenvolvimento',
  'Automação',
  'Inteligência artificial',
  'Segurança',
  'Novidades',
]

export const PASTAS = []

export const COLECOES = [
  {
    collection: 'artigos',
    schema: {},
    meta: {
      icon: 'article',
      sort: 1,
      display_template: '{{titulo}}',
      archive_field: 'status',
      archive_value: 'arquivado',
      unarchive_value: 'rascunho',
      translations: nome('Blog', { singular: 'Artigo', plural: 'Artigos' }),
    },
    fields: [
      {
        field: 'id',
        type: 'integer',
        schema: { is_primary_key: true, has_auto_increment: true },
        meta: { hidden: true, readonly: true, interface: 'input' },
      },
      ...bloco('artigo', 'Artigo', 'article', [
        linha('titulo', 'Título', { required: true }, { is_nullable: false }),
        escolha('categoria', 'Categoria', CATEGORIAS.map((c) => [c, c]), 'Setor público'),
        linha('autor', 'Autor', { width: 'half' }, { default_value: 'Emanuel Silva' }),
        campo('resumo', 'text', 'Resumo', {
          interface: 'input-multiline',
          required: true,
          note: 'Uma ou duas frases. Aparece no cartão do blog e no resultado do Google.',
          options: { softLength: 160 },
        }),
      ]),
      ...bloco('publicacao', 'Publicação', 'event_available', [
        escolha(
          'status',
          'Situação',
          [['rascunho', 'Rascunho'], ['publicado', 'Publicado'], ['arquivado', 'Arquivado']],
          'rascunho',
          { note: 'Só "Publicado" aparece no site.' },
        ),
        campo('data_publicacao', 'dateTime', 'Data e hora', {
          interface: 'datetime',
          width: 'half',
          note: 'Vazio = agora. Uma data futura agenda o artigo.',
        }),
      ]),
      ...bloco('capa', 'Foto de capa', 'image', [
        campo('foto', 'uuid', 'Foto de capa', {
          interface: 'file-image',
          special: ['file'],
          note: 'Deitada, de preferência com 1600 × 900. Sem foto, o site mostra uma capa com a categoria.',
        }),
        linha('foto_descricao', 'Descrição da foto', {
          note: 'Lida em voz alta para pessoas cegas. Ex.: "Servidora atendendo um cidadão no balcão".',
        }),
      ]),
      ...bloco('texto', 'Texto completo', 'notes', [
        campo('texto', 'text', 'Texto', {
          interface: 'input-rich-text-html',
          required: true,
          options: {
            toolbar: [
              'bold', 'italic', 'h2', 'h3', 'bullist', 'numlist', 'blockquote',
              'customLink', 'customImage', 'table', 'removeformat', 'undo', 'redo', 'fullscreen',
            ],
          },
        }),
      ]),
      // Preenchido na primeira publicação; escondido para não quebrar links divulgados
      linha('slug', 'Endereço da página', { hidden: true, readonly: true }, { is_unique: true }),
    ],
  },
]

/** Campos que apontam para a biblioteca de arquivos. */
export const RELACOES = [
  {
    collection: 'artigos',
    field: 'foto',
    related_collection: 'directus_files',
    schema: { on_delete: 'SET NULL' },
  },
]

/** Colunas da lista no painel. */
export const COLUNAS = {
  artigos: [['titulo', 460], ['categoria', 180], ['status', 130], ['data_publicacao', 200]],
}
export const ORDEM_LISTA = { artigos: ['-data_publicacao'] }
