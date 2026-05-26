import { ScrollReveal } from './ScrollReveal'

type ContactSectionProps = {
  whatsappUrl: string
}

export function ContactSection({ whatsappUrl }: ContactSectionProps) {
  return (
    <section id="contato" className="scroll-mt-24 py-16">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <div className="max-w-xl">
            <ScrollReveal>
              <p className="text-sm font-medium text-cyan-300/90">Contato</p>
              <h2 className="mt-3 font-[Orbitron] text-3xl font-semibold text-white sm:text-4xl">
                Conte seu cenário. Eu te devolvo um fluxo.
              </h2>
              <p className="mt-4 text-white/70">
                Junior Reisx (desenvolvedor de software e analista) cria automações sob medida
                para reduzir custos, acelerar atendimento e melhorar a previsibilidade.
              </p>
            </ScrollReveal>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#22C55E] px-6 py-3 text-sm font-semibold text-[#07110c] shadow-[0_0_24px_rgba(34,197,94,0.6)] ring-1 ring-[#22C55E]/50 transition hover:shadow-[0_0_36px_rgba(34,197,94,0.85)]"
              >
                Falar no WhatsApp
              </a>
              <a
                href="#automacoes"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('automacoes')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }}
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                Ver vitrine
              </a>
            </div>
          </div>

          <ScrollReveal delayMs={120} className="h-full">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_70px_rgba(6,182,212,0.08)]">
              <p className="font-semibold text-white">Checklist rápido</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Envie no WhatsApp:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li>• O que você quer automatizar</li>
                <li>• Quantos leads/atendimentos por dia</li>
                <li>• Se existe CRM, planilha ou sistema atual</li>
                <li>• O objetivo (reduzir custos, acelerar resposta, etc.)</li>
              </ul>

              <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-4">
                <p className="text-sm font-semibold text-cyan-200/90">Resposta rápida</p>
                <p className="mt-1 text-sm text-white/70">
                  Em geral, retorno inicial no mesmo dia útil.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

