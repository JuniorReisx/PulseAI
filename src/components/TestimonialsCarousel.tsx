import { useEffect, useMemo, useState } from 'react'

import { ScrollReveal } from './ScrollReveal'

type Testimonial = {
  quote: string
  name: string
  role: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'A automação organizou meu atendimento e o time finalmente consegue responder rápido. A diferença foi imediata.',
    name: 'Mariana S.',
    role: 'Gestora Comercial',
  },
  {
    quote:
      'Com o fluxo de pré-vendas, meus leads passaram a ser qualificados com consistência. Menos retrabalho, mais vendas.',
    name: 'Carlos A.',
    role: 'Founder',
  },
  {
    quote:
      'Relatórios e alertas automáticos reduziram custos e nos deram clareza para agir antes de virar problema.',
    name: 'Fernanda R.',
    role: 'Operações',
  },
  {
    quote:
      'O investimento se pagou rapidamente. Agora a empresa trabalha com previsibilidade e velocidade.',
    name: 'Rafael P.',
    role: 'Diretor de TI',
  },
] as const

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const total = testimonials.length

  const current = testimonials[index]!

  const intervalMs = useMemo(() => 6500, [])

  useEffect(() => {
    if (paused) return
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % total)
    }, intervalMs)

    return () => window.clearInterval(t)
  }, [intervalMs, paused, total])

  function next() {
    setIndex((i) => (i + 1) % total)
  }

  function prev() {
    setIndex((i) => (i - 1 + total) % total)
  }

  return (
    <section id="depoimentos" className="scroll-mt-24 py-16">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <p className="text-sm font-medium text-cyan-300/90">Depoimentos</p>
            <h2 className="mt-3 font-[Orbitron] text-3xl font-semibold text-white sm:text-4xl">
              Confiança construída com resultados
            </h2>
          </ScrollReveal>
        </div>

        <div
          className="mt-10 flex flex-col items-stretch justify-center gap-4 md:flex-row"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ScrollReveal className="md:flex-1">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_70px_rgba(6,182,212,0.07)]">
              <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_20%_10%,rgba(6,182,212,0.35),transparent_50%)]" />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/70">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
                    {index + 1} / {total}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
                      aria-label="Depoimento anterior"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
                      aria-label="Próximo depoimento"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-lg leading-relaxed text-white/85">
                    “{current.quote}”
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{current.name}</p>
                      <p className="text-sm text-white/65">{current.role}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {testimonials.map((t, i) => (
                        <button
                          // eslint-disable-next-line react/no-array-index-key
                          key={t.name}
                          type="button"
                          onClick={() => setIndex(i)}
                          className={[
                            'h-2.5 w-2.5 rounded-full transition',
                            i === index ? 'bg-cyan-400' : 'bg-white/20 hover:bg-white/30',
                          ].join(' ')}
                          aria-label={`Ir para depoimento ${i + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="md:w-80">
            <aside className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="font-[Orbitron] text-xl font-semibold text-white">
                Pulse AI
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Automação com foco em clareza, velocidade e consistência. Do briefing ao fluxo final.
              </p>
              <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white/85">O que você recebe</p>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  <li>• Fluxos desenhados para o seu cenário</li>
                  <li>• Integrações e automações seguras</li>
                  <li>• Ajustes e evolução contínua</li>
                </ul>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

