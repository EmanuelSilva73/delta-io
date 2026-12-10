/**
 * Textos das páginas legais (/politica-de-privacidade, /lgpd e /politica-de-cookies).
 *
 * Cada página tem `sections`; cada seção tem `title` e `blocks`. Um bloco pode ser:
 *   { p: 'texto' }                      parágrafo
 *   { list: ['item', ...] }             lista
 *   { table: { head: [...], rows: [[...], ...] } }
 *   { contact: true }                   dados do controlador e canal de contato (LegalView)
 *   { cookieButton: true }              botão que reabre as preferências de cookies
 *
 * `ctx` traz o nome da empresa (legalInfo em site.js) para compor os textos.
 * Revise estes textos com a assessoria jurídica antes de considerá-los definitivos.
 */
import { COOKIE_CONSENT_MAX_AGE_DAYS, COOKIE_CONSENT_KEY } from '../composables/useCookieConsent'

export function legalPages(ctx) {
  const company = ctx.company

  return {
    'politica-de-privacidade': {
      title: 'Política de Privacidade',
      breadcrumb: 'Política de Privacidade',
      intro: `Esta política explica como a ${company} trata os dados pessoais de quem visita este site ou entra em contato conosco, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).`,
      sections: [
        {
          title: '1. Quem é o controlador',
          blocks: [
            {
              p: `A ${company} é a controladora dos dados pessoais tratados por meio deste site, ou seja, é quem toma as decisões sobre esse tratamento.`,
            },
            { contact: true },
          ],
        },
        {
          title: '2. Quais dados coletamos',
          blocks: [
            {
              p: 'Este site não possui formulários de cadastro. Tratamos apenas os dados necessários para as finalidades abaixo:',
            },
            {
              list: [
                'Dados de contato que você nos envia por e-mail, WhatsApp ou redes sociais (por exemplo: nome, e-mail, telefone, organização e o conteúdo da mensagem).',
                'Dados técnicos de navegação registrados pelo servidor de hospedagem, como endereço IP, data e hora do acesso, navegador e páginas solicitadas, usados para segurança e funcionamento do site.',
                'Dados estatísticos de uso coletados pelo Google Analytics, somente se você autorizar o uso de cookies de estatística.',
                'A sua escolha sobre cookies, guardada no próprio navegador.',
              ],
            },
          ],
        },
        {
          title: '3. Para que usamos os dados e com qual base legal',
          blocks: [
            {
              table: {
                head: ['Finalidade', 'Base legal (LGPD)'],
                rows: [
                  [
                    'Responder contatos, preparar propostas e executar contratos',
                    'Procedimentos preliminares e execução de contrato (art. 7º, V)',
                  ],
                  [
                    'Garantir a segurança e o funcionamento do site',
                    'Legítimo interesse (art. 7º, IX)',
                  ],
                  [
                    'Medir a audiência do site para melhorá-lo (Google Analytics)',
                    'Consentimento (art. 7º, I), que pode ser revogado a qualquer momento',
                  ],
                  [
                    'Cumprir obrigações legais, fiscais e regulatórias',
                    'Cumprimento de obrigação legal (art. 7º, II)',
                  ],
                ],
              },
            },
          ],
        },
        {
          title: '4. Com quem compartilhamos',
          blocks: [
            {
              p: `A ${company} não vende dados pessoais. Os dados podem ser tratados por fornecedores que nos ajudam a operar o site, sempre limitados à finalidade do serviço:`,
            },
            {
              list: [
                'Cloudflare: hospedagem e entrega do site, proteção contra ataques e registros técnicos de acesso.',
                'Google (Google Fonts): carregamento das fontes do site, que envolve o envio do endereço IP aos servidores do Google.',
                'Google (Google Analytics): estatísticas de uso, somente com o seu consentimento.',
                'Autoridades públicas, quando houver obrigação legal ou ordem judicial.',
              ],
            },
          ],
        },
        {
          title: '5. Transferência internacional',
          blocks: [
            {
              p: 'Alguns desses fornecedores podem armazenar ou processar dados em servidores fora do Brasil. Nesses casos, a transferência segue as hipóteses do art. 33 da LGPD, como cláusulas contratuais e garantias de proteção adequadas oferecidas pelos fornecedores.',
            },
          ],
        },
        {
          title: '6. Por quanto tempo guardamos',
          blocks: [
            {
              list: [
                'Mensagens de contato: pelo tempo necessário para atender ao pedido e, se houver contratação, pelo prazo do contrato e dos prazos legais aplicáveis.',
                'Registros técnicos de acesso: pelo tempo definido pelo provedor de hospedagem para segurança.',
                'Dados do Google Analytics: até 14 meses, conforme a configuração de retenção da ferramenta.',
                `Preferência de cookies: até ${COOKIE_CONSENT_MAX_AGE_DAYS} dias; depois disso, pedimos a sua escolha novamente.`,
              ],
            },
          ],
        },
        {
          title: '7. Segurança',
          blocks: [
            {
              p: 'Adotamos medidas técnicas e administrativas para proteger os dados pessoais, como conexão criptografada (HTTPS), controle de acesso ao painel de gestão e atualização dos sistemas. Nenhum sistema é totalmente imune a incidentes; se algum ocorrer e puder gerar risco relevante, comunicaremos os titulares e a Autoridade Nacional de Proteção de Dados (ANPD), como determina a lei.',
            },
          ],
        },
        {
          title: '8. Seus direitos',
          blocks: [
            {
              p: 'Você pode, a qualquer momento, exercer os direitos previstos no art. 18 da LGPD. Veja a lista completa e como fazer o pedido na página "LGPD: seus direitos".',
            },
          ],
        },
        {
          title: '9. Atualizações desta política',
          blocks: [
            {
              p: 'Esta política pode ser atualizada para refletir mudanças no site ou na legislação. A data da última atualização aparece no topo da página.',
            },
          ],
        },
      ],
    },

    lgpd: {
      title: 'LGPD: seus direitos',
      breadcrumb: 'LGPD',
      intro:
        'A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) garante a você o controle sobre os seus dados pessoais. Veja quais são os seus direitos e como exercê-los junto à ' +
        `${company}.`,
      sections: [
        {
          title: 'Seus direitos como titular (art. 18)',
          blocks: [
            {
              list: [
                'Confirmação de que tratamos dados pessoais seus.',
                'Acesso aos dados que mantemos sobre você.',
                'Correção de dados incompletos, inexatos ou desatualizados.',
                'Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei.',
                'Portabilidade dos dados a outro fornecedor, nos termos da regulamentação da ANPD.',
                'Eliminação dos dados tratados com base no seu consentimento, salvo as exceções legais.',
                'Informação sobre as entidades com as quais compartilhamos os seus dados.',
                'Informação sobre a possibilidade de não consentir e as consequências da negativa.',
                'Revogação do consentimento a qualquer momento.',
                'Oposição a tratamento realizado em desconformidade com a lei.',
                'Revisão de decisões tomadas unicamente com base em tratamento automatizado.',
              ],
            },
          ],
        },
        {
          title: 'Como fazer um pedido',
          blocks: [
            {
              p: 'Envie o seu pedido para o canal abaixo, informando o seu nome, o direito que deseja exercer e um meio de contato. Para proteger os seus dados, podemos pedir informações que confirmem a sua identidade antes de atender.',
            },
            { contact: true },
            {
              p: 'Respondemos de forma clara e gratuita. Pedidos de confirmação de existência ou de acesso completo aos dados são atendidos em até 15 dias, conforme o art. 19 da LGPD.',
            },
          ],
        },
        {
          title: 'Cookies e consentimento',
          blocks: [
            {
              p: 'Você pode aceitar, recusar ou mudar a sua escolha sobre cookies opcionais quando quiser.',
            },
            { cookieButton: true },
          ],
        },
        {
          title: 'Autoridade Nacional de Proteção de Dados',
          blocks: [
            {
              p: 'Se entender que o seu pedido não foi atendido de forma adequada, você também pode apresentar uma reclamação à Autoridade Nacional de Proteção de Dados (ANPD), pelo site gov.br/anpd.',
            },
          ],
        },
      ],
    },

    'politica-de-cookies': {
      title: 'Política de Cookies',
      breadcrumb: 'Política de Cookies',
      intro:
        'Cookies e tecnologias parecidas (como o armazenamento local do navegador) são pequenos arquivos que guardam informações enquanto você navega. Aqui explicamos quais usamos e como controlá-los.',
      sections: [
        {
          title: 'Categorias que usamos',
          blocks: [
            {
              list: [
                'Necessários: garantem o funcionamento e a segurança do site e guardam a sua escolha sobre cookies. Não podem ser desativados.',
                'Estatística: ajudam a entender como o site é usado (páginas mais visitadas, origem das visitas), de forma agregada. Só são ativados com o seu consentimento.',
              ],
            },
            {
              p: 'Não usamos cookies de publicidade nem de rastreamento para anúncios.',
            },
          ],
        },
        {
          title: 'Lista de cookies',
          blocks: [
            {
              table: {
                head: ['Nome', 'Categoria', 'Fornecedor', 'Finalidade', 'Duração'],
                rows: [
                  [
                    COOKIE_CONSENT_KEY,
                    'Necessário',
                    company,
                    'Guarda a sua escolha sobre cookies (armazenamento local do navegador)',
                    `${COOKIE_CONSENT_MAX_AGE_DAYS} dias`,
                  ],
                  [
                    '_ga',
                    'Estatística',
                    'Google Analytics',
                    'Distingue visitantes de forma anônima',
                    '2 anos',
                  ],
                  [
                    '_ga_<ID>',
                    'Estatística',
                    'Google Analytics',
                    'Mantém o estado da sessão de navegação',
                    '2 anos',
                  ],
                ],
              },
            },
            {
              p: 'O provedor de hospedagem (Cloudflare) pode usar cookies técnicos de segurança, necessários para proteger o site contra acessos automatizados maliciosos.',
            },
          ],
        },
        {
          title: 'Como gerenciar',
          blocks: [
            {
              p: 'Ao entrar no site pela primeira vez, você escolhe se aceita os cookies opcionais. Você pode mudar essa escolha a qualquer momento pelo botão abaixo ou pelo link "Preferências de cookies" no rodapé. Ao recusar a estatística, os cookies do Google Analytics são apagados e deixam de ser usados.',
            },
            { cookieButton: true },
            {
              p: 'Também é possível bloquear ou apagar cookies nas configurações do seu navegador. Bloquear os cookies necessários pode fazer com que a sua escolha não seja lembrada.',
            },
          ],
        },
      ],
    },
  }
}
