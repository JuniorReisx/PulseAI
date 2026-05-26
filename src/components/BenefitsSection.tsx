import { ScrollReveal } from './ScrollReveal'

const benefits = [
  {
    title: 'Redução de custos',
    description: 'Automação de rotinas que elimina retrabalho e desperdício.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2l3 6 6 .8-4.5 4 1.2 6.2L12 16.7 6.3 19 7.5 12.8 3 8.8 9 8l3-6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Mais produtividade',
    description: 'Processos contínuos para o time focar no que realmente importa.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7h16M4 12h10M4 17h16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16 11l2 1-2 1"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Atendimento rápido',
    description: 'Respostas imediatas com contexto e escalonamento inteligente.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 22s8-4 8-10V6l-8-4-8 4v6c0 6 8 10 8 10Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 12.2l1.7 1.7 4-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const

export function BenefitsSection() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <p className="text-sm font-medium text-cyan-300/90">Por que funciona</p>
            <h2 className="mt-3 font-[Orbitron] text-3xl font-semibold text-white sm:text-4xl">
              Benefícios que você sente no dia a dia
            </h2>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {benefits.map((benefit, idx) => (
            <ScrollReveal key={benefit.title} delayMs={idx * 90}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_70px_rgba(6,182,212,0.08)] transition hover:border-cyan-400/25 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-200">
                    {benefit.icon}
                  </span>
                  <h3 className="font-semibold text-white">{benefit.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {benefit.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

