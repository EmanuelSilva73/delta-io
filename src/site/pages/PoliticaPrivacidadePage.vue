<script setup>
// Política de privacidade da Delta.io (LGPD - Lei nº 13.709/2018 e Marco Civil da Internet - Lei nº 12.965/2014).
// Estrutura inspirada em portais públicos, adaptada para empresa privada.
import { computed } from 'vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import { contactValue } from '../contact'

const ATUALIZADA_EM = '16 de dezembro de 2026'
const email = computed(() => contactValue('email', 'suporte.deltaio@gmail.com'))

const secoes = [
  { id: 'quem-somos', titulo: 'Quem somos' },
  { id: 'lgpd', titulo: 'Sobre a Lei Geral de Proteção de Dados' },
  { id: 'dados-coletados', titulo: 'Quais dados coletamos' },
  { id: 'finalidades', titulo: 'Para que usamos os dados e com qual base legal' },
  { id: 'cookies', titulo: 'Dados de navegação e cookies' },
  { id: 'compartilhamento', titulo: 'Com quem compartilhamos' },
  { id: 'retencao', titulo: 'Por quanto tempo guardamos' },
  { id: 'seguranca', titulo: 'Como protegemos os dados' },
  { id: 'direitos', titulo: 'Seus direitos como titular' },
  { id: 'contato', titulo: 'Canal de privacidade' },
  { id: 'atualizacoes', titulo: 'Atualizações desta política' },
]

const imprimir = () => window.print()
</script>

<template>
  <div style="font-family: Inter, system-ui, sans-serif; color: #0f1b2d; background: #f6f8fb">
    <SiteHeader accent="#1D4ED8" caju="#F59E4A" :home="false" />

    <section style="position: relative; z-index: 1; background: #0f1b2d; color: #ffffff">
      <div
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 32px 64px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        "
      >
        <nav aria-label="Você está em" style="font-size: 14px; color: #94a3b8">
          <ol
            style="
              margin: 0;
              padding: 0;
              list-style: none;
              display: flex;
              flex-wrap: wrap;
              gap: 8px;
              align-items: center;
            "
          >
            <li>
              <a class="hv-nav" href="/" style="color: #cbd5e1; text-decoration: none">Início</a>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" style="color: #ffffff; font-weight: 600">
              Política de privacidade
            </li>
          </ol>
        </nav>
        <h1
          style="
            margin: 0;
            font-size: 54px;
            line-height: 1.06;
            font-weight: 700;
            letter-spacing: -0.02em;
          "
        >
          Política de privacidade
        </h1>
        <p style="margin: 0; font-size: 19px; line-height: 1.6; color: #cbd5e1">
          Esta política explica, de forma simples, quais dados pessoais a Delta.io coleta no site
          deltaio.com.br, para que eles são usados, com quem são compartilhados e como você pode
          exercer os seus direitos, conforme a Lei Geral de Proteção de Dados Pessoais (Lei nº
          13.709/2018).
        </p>
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px">
          <span style="font-size: 14px; color: #94a3b8"
            >Última atualização: {{ ATUALIZADA_EM }}</span
          >
          <button
            type="button"
            class="hv-soft dl-no-print"
            @click="imprimir"
            style="
              min-height: 40px;
              padding: 0 16px;
              border-radius: 10px;
              border: 1px solid rgba(255, 255, 255, 0.25);
              background: transparent;
              color: #fff;
              font:
                600 14px Inter,
                system-ui,
                sans-serif;
              cursor: pointer;
            "
          >
            Imprimir ou salvar em PDF
          </button>
        </div>
      </div>
    </section>

    <section style="position: relative; z-index: 2; background: #ffffff">
      <div
        class="dl-politica"
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 32px 96px;
          display: grid;
          grid-template-columns: minmax(0, 280px) minmax(0, 1fr);
          gap: 48px;
          align-items: start;
        "
      >
        <nav
          aria-label="Nesta página"
          class="dl-politica-indice dl-no-print"
          style="
            position: sticky;
            top: 24px;
            background: #f8fafc;
            border: 1px solid #e3e8f0;
            border-radius: 16px;
            padding: 20px;
          "
        >
          <h2 style="margin: 0 0 12px; font-size: 15px !important; font-weight: 700">
            Nesta página
          </h2>
          <ol
            style="
              margin: 0;
              padding: 0 0 0 20px;
              display: flex;
              flex-direction: column;
              gap: 8px;
              font-size: 14px;
              line-height: 1.4;
            "
          >
            <li v-for="s in secoes" :key="s.id">
              <a :href="`#${s.id}`" style="color: #1d4ed8; text-decoration: none">{{ s.titulo }}</a>
            </li>
          </ol>
        </nav>

        <article
          class="dl-texto-legal"
          style="
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 40px;
            font-size: 16px;
            line-height: 1.7;
            color: #334155;
          "
        >
          <section id="quem-somos">
            <h2>1. Quem somos</h2>
            <p>
              A <strong>Delta.io</strong> é uma empresa de tecnologia que desenvolve sites
              institucionais, sistemas e ferramentas de transparência pública para empresas,
              prefeituras e câmaras. Temos sedes em Serra Talhada (PE), Teresina (PI) e Araripina
              (PE) e atendemos clientes de todo o Brasil, de forma online e presencial.
            </p>
            <p>
              Para os dados pessoais tratados neste site, a Delta.io atua como
              <strong>controladora</strong>, ou seja, é quem decide como e para que esses dados são
              usados. Quando prestamos serviços a prefeituras, câmaras e empresas (por exemplo,
              hospedando a ouvidoria ou o e-SIC de um cliente), atuamos como
              <strong>operadora</strong>, seguindo as instruções e a política de privacidade de cada
              cliente.
            </p>
          </section>

          <section id="lgpd">
            <h2>2. Sobre a Lei Geral de Proteção de Dados</h2>
            <p>
              A Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018) define regras
              para o uso de dados pessoais, isto é, de qualquer informação que identifique ou possa
              identificar uma pessoa. Ela garante direitos aos titulares dos dados e exige que as
              empresas tratem esses dados apenas para finalidades legítimas, informadas e com a
              segurança adequada.
            </p>
            <p>
              Este site também segue o Marco Civil da Internet (Lei nº 12.965/2014), que trata da
              privacidade e da guarda de registros de acesso na internet.
            </p>
          </section>

          <section id="dados-coletados">
            <h2>3. Quais dados coletamos</h2>
            <h3>Dados que você nos informa</h3>
            <ul>
              <li>
                <strong>Formulário de contato e de proposta:</strong> nome, empresa, prefeitura ou
                câmara, e-mail, telefone ou WhatsApp, serviço de interesse e a descrição do que você
                precisa.
              </li>
              <li>
                <strong>Formulário de diagnóstico PNTP:</strong> tipo de instituição, município,
                nome, cargo ou setor, e-mail, telefone, endereço do portal e o selo desejado.
              </li>
              <li>
                <strong>Conversas pelo WhatsApp ou e-mail:</strong> as informações que você decidir
                enviar ao falar com a nossa equipe.
              </li>
            </ul>
            <h3>Dados coletados automaticamente</h3>
            <ul>
              <li>
                <strong>Dados de navegação:</strong> endereço IP, data e hora do acesso, tipo de
                navegador e dispositivo, páginas visitadas e a origem do acesso.
              </li>
              <li>
                <strong>Cookies e armazenamento local:</strong> pequenos arquivos que ajudam o site
                a funcionar e a medir o uso (veja a seção 5).
              </li>
            </ul>
            <p>
              Não pedimos dados pessoais sensíveis (como saúde, religião ou biometria) nem dados de
              crianças e adolescentes. Por favor, não envie esse tipo de informação nos formulários.
            </p>
          </section>

          <section id="finalidades">
            <h2>4. Para que usamos os dados e com qual base legal</h2>
            <p>
              Usamos os dados apenas para as finalidades abaixo, cada uma com uma base legal da
              LGPD:
            </p>
            <ul>
              <li>
                <strong>Responder ao seu contato e preparar propostas</strong>: base legal:
                consentimento, que você dá ao marcar a caixa de concordância do formulário, e
                procedimentos preliminares a um contrato, a seu pedido (art. 7º, incisos I e V).
              </li>
              <li>
                <strong>Prestar os serviços contratados</strong> e manter o relacionamento com o
                cliente: execução de contrato (art. 7º, inciso V).
              </li>
              <li>
                <strong>Medir o uso do site e melhorar o conteúdo</strong>, com estatísticas de
                acesso: legítimo interesse (art. 7º, inciso IX), sempre respeitando os seus direitos
                e expectativas.
              </li>
              <li>
                <strong>Proteger o site contra spam, fraudes e ataques</strong>: legítimo interesse
                (art. 7º, inciso IX).
              </li>
              <li>
                <strong>Guardar registros de acesso</strong> e atender pedidos de autoridades:
                cumprimento de obrigação legal (art. 7º, inciso II, e art. 15 do Marco Civil da
                Internet).
              </li>
            </ul>
            <p>
              Não vendemos dados pessoais e não os usamos para finalidades diferentes das informadas
              aqui.
            </p>
          </section>

          <section id="cookies">
            <h2>5. Dados de navegação e cookies</h2>
            <p>
              Cookies são pequenos arquivos guardados no seu navegador. Neste site usamos três
              tipos:
            </p>
            <ul>
              <li>
                <strong>Necessários:</strong> lembram que você já viu o aviso de cookies, para que
                ele não apareça em toda visita. Ficam guardados no próprio navegador.
              </li>
              <li>
                <strong>Estatísticos (Google Analytics):</strong> contam visitas e mostram quais
                páginas são mais acessadas, de forma agregada. Não usamos esses dados para
                identificar você nem para publicidade.
              </li>
              <li>
                <strong>Segurança (hCaptcha):</strong> verificam, nos formulários, se quem está
                enviando é uma pessoa e não um robô.
              </li>
            </ul>
            <p>
              Você pode apagar ou bloquear cookies nas configurações do seu navegador. Se bloquear
              os cookies de segurança, talvez não consiga enviar os formulários; nesse caso, fale
              com a gente pelo WhatsApp ou pelo e-mail.
            </p>
          </section>

          <section id="compartilhamento">
            <h2>6. Com quem compartilhamos</h2>
            <p>
              Para o site funcionar, contamos com fornecedores que tratam dados em nosso nome
              (operadores), apenas para as finalidades desta política:
            </p>
            <ul>
              <li><strong>Cloudflare:</strong> hospedagem e proteção do site.</li>
              <li>
                <strong>Web3Forms:</strong> recebimento dos formulários e envio para o nosso e-mail.
              </li>
              <li><strong>hCaptcha:</strong> verificação contra robôs nos formulários.</li>
              <li><strong>Google Analytics:</strong> estatísticas de acesso ao site.</li>
              <li>
                <strong>WhatsApp (Meta):</strong> quando você escolhe falar com a gente pelo
                WhatsApp, a conversa segue as regras desse aplicativo.
              </li>
            </ul>
            <p>
              Alguns desses fornecedores guardam dados em servidores fora do Brasil. Nesses casos, a
              transferência internacional ocorre nas hipóteses permitidas pela LGPD (art. 33), com
              empresas que adotam medidas de segurança e proteção de dados.
            </p>
            <p>
              Também podemos compartilhar dados quando a lei exigir ou por ordem de autoridade
              judicial ou administrativa.
            </p>
          </section>

          <section id="retencao">
            <h2>7. Por quanto tempo guardamos</h2>
            <ul>
              <li>
                <strong>Pedidos de contato e de proposta:</strong> pelo tempo necessário para
                responder e negociar. Se não houver contratação, eliminamos os dados em até 12 meses
                após o último contato.
              </li>
              <li>
                <strong>Dados de clientes:</strong> durante o contrato e, depois dele, pelo prazo
                exigido por lei, como as obrigações fiscais e contábeis.
              </li>
              <li>
                <strong>Registros de acesso ao site:</strong> por 6 meses, como determina o art. 15
                do Marco Civil da Internet.
              </li>
            </ul>
            <p>
              Ao fim desses prazos, os dados são eliminados ou anonimizados, salvo nas hipóteses em
              que a lei permite mantê-los (art. 16 da LGPD).
            </p>
          </section>

          <section id="seguranca">
            <h2>8. Como protegemos os dados</h2>
            <p>
              Adotamos medidas técnicas e administrativas para proteger os dados contra acessos não
              autorizados, perda ou vazamento, como conexão segura (HTTPS), acesso restrito à equipe
              que precisa dos dados, senhas fortes e fornecedores com boas práticas de segurança. Se
              acontecer um incidente de segurança que possa trazer risco aos titulares, vamos
              comunicar a Autoridade Nacional de Proteção de Dados (ANPD) e as pessoas afetadas,
              como prevê a LGPD.
            </p>
          </section>

          <section id="direitos">
            <h2>9. Seus direitos como titular</h2>
            <p>Pelo art. 18 da LGPD, você pode pedir à Delta.io, a qualquer momento e sem custo:</p>
            <ul>
              <li>a confirmação de que tratamos os seus dados;</li>
              <li>o acesso aos seus dados;</li>
              <li>a correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>
                a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou
                tratados em desacordo com a lei;
              </li>
              <li>a portabilidade dos dados a outro fornecedor;</li>
              <li>a eliminação dos dados tratados com o seu consentimento;</li>
              <li>a informação sobre com quem compartilhamos os seus dados;</li>
              <li>
                a informação sobre a possibilidade de não dar o consentimento e sobre as
                consequências disso;
              </li>
              <li>a revogação do consentimento.</li>
            </ul>
            <p>
              Respondemos pedidos de confirmação e de acesso de forma simplificada imediatamente ou,
              se você preferir uma declaração completa, em até 15 dias (art. 19 da LGPD). Para sua
              segurança, podemos pedir informações que confirmem a sua identidade.
            </p>
            <p>
              Se não ficar satisfeito com a nossa resposta, você também pode apresentar uma
              reclamação à Autoridade Nacional de Proteção de Dados (ANPD) ou aos órgãos de defesa
              do consumidor.
            </p>
          </section>

          <section id="contato">
            <h2>10. Canal de privacidade</h2>
            <p>
              Para dúvidas sobre esta política ou para exercer os seus direitos, fale com a Delta.io
              pelo e-mail <a :href="`mailto:${email}`">{{ email }}</a
              >, de segunda a sexta, das 8h às 18h. Esse é o nosso canal de comunicação com os
              titulares de dados e com a ANPD.
            </p>
          </section>

          <section id="atualizacoes">
            <h2>11. Atualizações desta política</h2>
            <p>
              Esta política pode ser atualizada para refletir mudanças no site, nos serviços ou na
              legislação. A data da última atualização fica sempre no topo desta página. Quando a
              mudança for relevante, avisaremos no próprio site.
            </p>
          </section>
        </article>
      </div>
    </section>

    <SiteFooter accent="#1D4ED8" caju="#F59E4A" :home="false" />
  </div>
</template>
