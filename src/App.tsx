import { AutomationsSection } from './components/AutomationsSection'
import { BenefitsSection } from './components/BenefitsSection'
import { ProductivityDashboard } from './components/ProductivityDashboard'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { TestimonialsCarousel } from './components/TestimonialsCarousel'

const WHATSAPP_NUMBER = 'SEUNUMERO'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export default function App() {
  const navItems = [
    { label: 'Início', id: 'inicio' },
    { label: 'Automações', id: 'automacoes' },
    { label: 'Resultados', id: 'resultados' },
    { label: 'Depoimentos', id: 'depoimentos' },
    { label: 'Contato', id: 'contato' },
  ]

  return (
    <>
      <Header items={navItems} whatsappUrl={WHATSAPP_URL} />

      <main className="flex-1">
        <HeroSection whatsappUrl={WHATSAPP_URL} />
        <AutomationsSection />
        <BenefitsSection />
        <ProductivityDashboard />
        <TestimonialsCarousel />
        <ContactSection whatsappUrl={WHATSAPP_URL} />
      </main>

      <Footer />
    </>
  )
}
