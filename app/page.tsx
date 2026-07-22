export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-white font-bold text-xl">⚡ IronVault</h1>
            <p className="text-slate-400 text-xs">Payments</p>
          </div>
          <a
            href="https://backoffice.ironvaultpayments.com.br/login"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Já sou parceiro
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <span className="bg-indigo-500/20 text-indigo-400 text-xs font-medium px-3 py-1 rounded-full">
          Gateway de pagamentos brasileiro
        </span>
        <h2 className="text-white text-5xl font-bold mt-6 leading-tight">
          Aceite PIX no seu negócio
          <br />
          <span className="text-indigo-400">com facilidade</span>
        </h2>
        <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
          Integre pagamentos PIX em minutos. Dashboard completo, webhook
          automático e suporte dedicado para o seu negócio crescer.
        </p>
        <div className="flex gap-4 justify-center mt-10">
          <a
            href="#cadastro"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Quero ser parceiro
          </a>
          <a
            href="#como-funciona"
            className="border border-slate-600 hover:border-slate-400 text-slate-400 hover:text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Saiba mais
          </a>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="bg-slate-800/50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-white text-3xl font-bold text-center mb-4">
            Como funciona
          </h3>
          <p className="text-slate-400 text-center mb-16">
            Três passos simples para começar a receber
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h4 className="text-white font-medium text-lg mb-2">
                Cadastre-se
              </h4>
              <p className="text-slate-400 text-sm">
                Preencha o formulário abaixo com suas informações e solicite
                acesso à plataforma.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h4 className="text-white font-medium text-lg mb-2">
                Aguarde aprovação
              </h4>
              <p className="text-slate-400 text-sm">
                Nossa equipe analisa sua solicitação e entra em contato em até
                24 horas.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h4 className="text-white font-medium text-lg mb-2">
                Comece a receber
              </h4>
              <p className="text-slate-400 text-sm">
                Acesse o backoffice, gere sua API Key e integre o PIX no seu
                negócio em minutos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h3 className="text-white text-3xl font-bold text-center mb-4">
          Por que escolher o IronVault?
        </h3>
        <p className="text-slate-400 text-center mb-16">
          Tudo que você precisa para aceitar pagamentos
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-2xl mb-4">⚡</div>
            <h4 className="text-white font-medium text-lg mb-2">
              PIX instantâneo
            </h4>
            <p className="text-slate-400 text-sm">
              Receba pagamentos PIX em segundos, com confirmação automática via
              webhook.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-2xl mb-4">📊</div>
            <h4 className="text-white font-medium text-lg mb-2">
              Dashboard completo
            </h4>
            <p className="text-slate-400 text-sm">
              Acompanhe todas as suas transações, receita e métricas em tempo
              real.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-2xl mb-4">🔑</div>
            <h4 className="text-white font-medium text-lg mb-2">API simples</h4>
            <p className="text-slate-400 text-sm">
              Integre em minutos com nossa API REST. Gere sua API Key e comece a
              receber.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-2xl mb-4">🔒</div>
            <h4 className="text-white font-medium text-lg mb-2">
              Seguro e confiável
            </h4>
            <p className="text-slate-400 text-sm">
              JWT, rate limiting, idempotência e retry automático para sua
              tranquilidade.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-2xl mb-4">🔔</div>
            <h4 className="text-white font-medium text-lg mb-2">
              Notificações automáticas
            </h4>
            <p className="text-slate-400 text-sm">
              Seus clientes recebem emails automáticos sobre o status dos
              pagamentos.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-2xl mb-4">🇧🇷</div>
            <h4 className="text-white font-medium text-lg mb-2">
              100% brasileiro
            </h4>
            <p className="text-slate-400 text-sm">
              Desenvolvido no Brasil, para negócios brasileiros. Suporte em
              português.
            </p>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section id="cadastro" className="bg-slate-800/50 py-24">
        <div className="max-w-2xl mx-auto px-6">
          <h3 className="text-white text-3xl font-bold text-center mb-4">
            Solicite seu acesso
          </h3>
          <p className="text-slate-400 text-center mb-12">
            Preencha o formulário e entraremos em contato em até 24 horas
          </p>

          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
            <div className="space-y-4">
              <div>
                <label className="text-slate-300 text-sm mb-1 block">
                  Nome completo
                </label>
                <input
                  type="text"
                  className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">
                  E-mail
                </label>
                <input
                  type="email"
                  className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">
                  Nome do negócio
                </label>
                <input
                  type="text"
                  className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
                  placeholder="Sua empresa ou loja"
                />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">
                  Telefone (opcional)
                </label>
                <input
                  type="tel"
                  className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
                  placeholder="(11) 99999-9999"
                />
              </div>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition-colors mt-2">
                Solicitar acesso
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-white font-bold">⚡ IronVault Payments</h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Gateway de pagamentos brasileiro
            </p>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 IronVault Payments. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
