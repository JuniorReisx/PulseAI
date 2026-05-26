import { ScrollReveal } from './ScrollReveal'

type Automation = {
  title: string
  description: string
  id: string
}

const automations: Automation[] = [
  {
    id: 'lead-quantum',
    title: 'Lead Quantum (WhatsApp + CRM)',
    description:
      'Converte contatos em oportunidades com roteamento inteligente e follow-ups automáticos.',
  },
  {
    id: 'billing-orbit',
    title: 'Cobrança Orbit (Rotina de Pagamentos)',
    description:
      'Reduz atrasos com lembretes personalizados, regras de negociação e auditoria completa.',
  },
  {
    id: 'support-neon',
    title: 'Suporte Neon (Atendimento 24/7)',
    description:
      'Respostas rápidas com classificação de tickets e escalonamento para o time humano.',
  },
  {
    id: 'sales-cascade',
    title: 'Pré-vendas Cascade (Qualificação)',
    description:
      'Qualifica o cliente em poucos passos e entrega para o time comercial no timing certo.',
  },
  {
    id: 'ops-synth',
    title: 'Operações Synth (Padronização de Fluxos)',
    description:
      'Transforma processos manuais em fluxos consistentes, com status e métricas claras.',
  },
  {
    id: 'insights-zen',
    title: 'Insights Zen (Painel de Performance)',
    description:
      'Monitoramento e relatórios automáticos para decisões melhores, mais rápidas e com histórico.',
  },
]

export function AutomationsSection() {
  return (
    <section id="automacoes" className="scroll-mt-24 py-16">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <p className="text-sm font-medium text-cyan-300/90">Vitrine</p>
            <h2 className="mt-3 font-[Orbitron] text-3xl font-semibold text-white sm:text-4xl">
              Automações prontas para acelerar seu negócio
            </h2>
            <p className="mt-4 text-white/70">
              Cada solução foi desenhada para ser clara, escalável e fácil de integrar.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {automations.map((automation, index) => (
            <ScrollReveal key={automation.id} delayMs={index * 70} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_0_60px_rgba(6,182,212,0.08)] transition hover:-translate-y-0.5 hover:border-cyan-400/25">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-cyan-500/20 bg-gradient-to-b from-cyan-400/10 to-transparent p-3">
                  <div className="flex h-full items-center justify-center rounded-lg border border-white/10 bg-white/5">
                    <span className="text-sm font-semibold text-cyan-200/70">
                      Imagem (placeholder)
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-semibold text-white">{automation.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {automation.description}
                </p>

                <div className="mt-auto pt-5">
                  <a
                    href="#contato"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById('contato')?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      })
                    }}
                  >
                    Saiba mais
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

