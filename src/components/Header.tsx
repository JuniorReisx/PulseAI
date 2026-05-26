import { useEffect, useState } from 'react'

import { cn } from '../lib/cn'

type NavItem = {
  label: string
  id: string
}

type HeaderProps = {
  items: NavItem[]
  whatsappUrl: string
}

export function Header({ items, whatsappUrl }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollTo(id: string) {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 border-b border-white/0 transition-colors',
        scrolled ? 'border-white/10 bg-[#0F172A]/75 backdrop-blur' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-4 py-3">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault()
            setMenuOpen(false)
            scrollTo('inicio')
          }}
          className="group flex items-center gap-2"
          aria-label="Pulse AI"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.35)]">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-[Orbitron] text-base font-semibold text-white">
              Pulse AI
            </span>
            <span className="text-xs text-white/60">Automações inteligentes</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(item.id)
              }}
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#07110c] shadow-[0_0_24px_rgba(34,197,94,0.6)] ring-1 ring-[#22C55E]/50 transition hover:shadow-[0_0_36px_rgba(34,197,94,0.85)]"
          >
            WhatsApp
          </a>
        </nav>

        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-white/90"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M4 12H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden">
          <div className="mx-auto w-full max-w-[1200px] px-4 pb-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 shadow-[0_0_40px_rgba(6,182,212,0.15)]">
              <div className="flex flex-col gap-1">
                {items.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setMenuOpen(false)
                      scrollTo(item.id)
                    }}
                    className="rounded-xl px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-[#22C55E] px-4 py-3 text-sm font-semibold text-[#07110c] shadow-[0_0_24px_rgba(34,197,94,0.6)] ring-1 ring-[#22C55E]/50 transition hover:shadow-[0_0_36px_rgba(34,197,94,0.85)]"
                >
                  Fale no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

