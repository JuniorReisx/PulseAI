import { useEffect, useRef, useState } from 'react'

import { ScrollReveal } from './ScrollReveal'

type Metric = {
  label: string
  value: number
  suffix: string
  trend: string
  positive: boolean
}

const metricsAuto: Metric[] = [
  { label: 'Produtividade', value: 68, suffix: '%', trend: '+12% este mês', positive: true },
  { label: 'Redução de custos', value: 32, suffix: '%', trend: 'economia operacional', positive: true },
  { label: 'Tempo de resposta', value: 54, suffix: '%', trend: 'mais rápido', positive: true },
]

const metricsManual: Metric[] = [
  { label: 'Produtividade', value: 14, suffix: '%', trend: 'estagnado', positive: true },
  { label: 'Redução de custos', value: 5, suffix: '%', trend: 'pouca economia', positive: true },
  { label: 'Tempo de resposta', value: 12, suffix: '%', trend: 'lento', positive: true },
]

/** Barras da semana — valores “com automação” (0–100) */
const weekData = [
  { day: 'Seg', manual: 42, auto: 78 },
  { day: 'Ter', manual: 45, auto: 82 },
  { day: 'Qua', manual: 40, auto: 85 },
  { day: 'Qui', manual: 48, auto: 88 },
  { day: 'Sex', manual: 44, auto: 92 },
  { day: 'Sáb', manual: 35, auto: 75 },
  { day: 'Dom', manual: 30, auto: 70 },
]

const comparisons = [
  { label: 'Tarefas manuais / dia', manual: 85, auto: 28 },
  { label: 'Custo por atendimento', manual: 72, auto: 38 },
  { label: 'SLA cumprido', manual: 55, auto: 94 },
]

function useCountUp(target: number, active: boolean, durationMs = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, durationMs])

  return value
}

function MetricCard({
  metric,
  active,
  delayMs,
}: {
  metric: Metric
  active: boolean
  delayMs: number
}) {
  const count = useCountUp(metric.value, active)

  return (
    <div
      className="rounded-xl border border-white/10 bg-[#0F172A]/80 p-4 transition"
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-white/55">
        {metric.label}
      </p>
      <p className="mt-2 font-[Orbitron] text-2xl font-semibold text-white">
        {metric.positive ? '+' : '-'}
        {count}
        {metric.suffix}
      </p>
      <p className="mt-1 text-xs text-[#22C55E]">{metric.trend}</p>
    </div>
  )
}

export function ProductivityDashboard() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [active, setActive] = useState(false)
  const [mode, setMode] = useState<'auto' | 'manual'>('auto')

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="resultados" ref={sectionRef} className="scroll-mt-24 py-16">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <ScrollReveal>
              <p className="text-sm font-medium text-cyan-300/90">Impacto mensurável</p>
              <h2 className="mt-3 font-[Orbitron] text-3xl font-semibold text-white sm:text-4xl">
                Veja o que muda quando você automatiza
              </h2>
              <p className="mt-4 text-white/70">
                Painel ilustrativo com indicadores típicos: mais produtividade, menos custo
                operacional e atendimento mais rápido — o tipo de ganho que empresas alcançam
                ao substituir rotinas manuais por fluxos inteligentes.
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="mt-6">
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  Menos retrabalho e tarefas repetitivas no dia a dia
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]" />
                  Custos operacionais mais previsíveis
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  Time focado em decisões, não em copiar e colar
                </li>
              </ul>
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={150}>
            <div className="overflow-hidden rounded-2xl border border-cyan-500/20 bg-white/5 shadow-[0_0_80px_rgba(6,182,212,0.12)]">
              {/* Cabeçalho do painel */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
                  </span>
                  <span className="font-[Orbitron] text-sm font-semibold text-white">
                    Pulse AI · Dashboard
                  </span>
                </div>

                <div className="flex rounded-lg border border-white/10 bg-[#0F172A]/60 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setMode('manual')}
                    className={[
                      'rounded-md px-3 py-1.5 font-medium transition',
                      mode === 'manual'
                        ? 'bg-white/15 text-white'
                        : 'text-white/50 hover:text-white/80',
                    ].join(' ')}
                  >
                    Sem automação
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('auto')}
                    className={[
                      'rounded-md px-3 py-1.5 font-medium transition',
                      mode === 'auto'
                        ? 'bg-cyan-500/25 text-cyan-100'
                        : 'text-white/50 hover:text-white/80',
                    ].join(' ')}
                  >
                    Com automação
                  </button>
                </div>
              </div>

              <div className="p-5">
                {/* KPIs */}
                <div className="grid gap-3 sm:grid-cols-3">
                  {(mode === 'auto' ? metricsAuto : metricsManual).map((m, i) => (
                    <MetricCard
                      key={`${mode}-${m.label}`}
                      metric={m}
                      active={active}
                      delayMs={i * 80}
                    />
                  ))}
                </div>

                {mode === 'manual' && (
                  <p className="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs text-amber-100/90">
                    Modo manual: indicadores abaixo do potencial. Alterne para &quot;Com
                    automação&quot; e veja a diferença.
                  </p>
                )}

                {/* Gráfico semanal */}
                <div className="mt-6 rounded-xl border border-white/10 bg-[#0F172A]/50 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">Produtividade semanal</p>
                    <div className="flex gap-4 text-xs text-white/55">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-sm bg-white/25" />
                        Manual
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-sm bg-cyan-400" />
                        Automatizado
                      </span>
                    </div>
                  </div>

                  <div className="flex h-36 items-end justify-between gap-1 sm:gap-2">
                    {weekData.map((bar) => {
                      const manualH = mode === 'auto' ? bar.manual : bar.manual * 0.85
                      const autoH = mode === 'auto' ? bar.auto : bar.manual
                      return (
                        <div key={bar.day} className="flex flex-1 flex-col items-center gap-1">
                          <div className="flex h-28 w-full items-end justify-center gap-0.5 sm:gap-1">
                            <div
                              className="w-[40%] max-w-3 rounded-t bg-white/20 transition-all duration-1000 ease-out"
                              style={{ height: active ? `${manualH}%` : '0%' }}
                            />
                            <div
                              className="w-[40%] max-w-3 rounded-t bg-gradient-to-t from-cyan-600 to-cyan-400 transition-all duration-1000 ease-out"
                              style={{
                                height: active ? `${autoH}%` : '0%',
                                transitionDelay: '150ms',
                              }}
                            />
                          </div>
                          <span className="text-[10px] text-white/45 sm:text-xs">{bar.day}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Comparativo antes / depois */}
                <div className="mt-5 space-y-4">
                  <p className="text-sm font-semibold text-white">Comparativo operacional</p>
                  {comparisons.map((row, i) => {
                    const manualVal = mode === 'auto' ? row.manual : Math.min(row.manual + 12, 98)
                    const autoVal = mode === 'auto' ? row.auto : row.manual
                    return (
                      <div key={row.label}>
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span className="text-white/65">{row.label}</span>
                          <span className="font-medium text-cyan-300">
                            {mode === 'auto' ? `−${row.manual - row.auto}%` : '—'}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <div className="h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-white/30 transition-all duration-1000 ease-out"
                              style={{
                                width: active ? `${manualVal}%` : '0%',
                                transitionDelay: `${i * 100}ms`,
                              }}
                            />
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#22C55E] to-cyan-400 transition-all duration-1000 ease-out"
                              style={{
                                width: active ? `${autoVal}%` : '0%',
                                transitionDelay: `${i * 100 + 120}ms`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  <p className="text-[11px] text-white/40">
                    * Valores ilustrativos para demonstração. Resultados reais variam por processo.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
