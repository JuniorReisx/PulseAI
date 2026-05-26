import { ScrollReveal } from './ScrollReveal'

type HeroSectionProps = {
  whatsappUrl: string
}

export function HeroSection({ whatsappUrl }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0F172A]" />

        {/* Glow radial + grade futurista */}
        <div className="absolute inset-0 opacity-90 [background-image:radial-gradient(ellipse_at_top,_rgba(6,182,212,0.40),transparent_58%)]" />
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(6,182,212,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:72px_72px]" />

        {/* Linha horizontal sutil */}
        <div className="absolute left-1/2 top-[45%] h-px w-[1400px] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-16">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <p className="mb-4 text-sm font-medium text-cyan-300/90">
              Pulse AI • automação inteligente
            </p>
            <h1 className="font-[Orbitron] text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Automatize o futuro do seu negócio
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Soluções inteligentes de automação para empresas visionárias
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-6 py-3 text-sm font-semibold text-[#07110c] shadow-[0_0_24px_rgba(34,197,94,0.6)] ring-1 ring-[#22C55E]/50 transition hover:shadow-[0_0_36px_rgba(34,197,94,0.85)]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M21 11.5c0 4.7-4.03 8.5-9 8.5-1.6 0-3.1-.35-4.4-1l-4.6 1 1.2-4.1C3.43 13.5 3 12.1 3 10.8 3 6.2 7.03 2.5 12 2.5s9 3.7 9 9Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.8 9.2c1.1 2.1 2.9 3.9 5 5l1.7-1.7c.2-.2.5-.3.8-.2l2.1.7c.3.1.5.4.5.7 0 2.2-1.8 4-4 4-4.7 0-8.8-4.1-8.8-8.8 0-2.2 1.8-4 4-4 .3 0 .6.2.7.5l.7 2.1c.1.3 0 .6-.2.8L8.8 9.2Z"
                    fill="currentColor"
                  />
                </svg>
                Fale comigo no WhatsApp
              </a>

              <a
                href="#automacoes"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('automacoes')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }}
              >
                Ver automações
              </a>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">Integrações</p>
                <p className="mt-1 text-sm text-white/65">Zapier, APIs e fluxo inteligente</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">Métricas</p>
                <p className="mt-1 text-sm text-white/65">Acompanhe resultados em tempo real</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">Velocidade</p>
                <p className="mt-1 text-sm text-white/65">Do briefing ao MVP rápido</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

