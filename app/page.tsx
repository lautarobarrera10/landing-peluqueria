import Header from "./components/Header"
import Hero from "./components/Hero"
import Features from "./components/Features"
import CallToAction from "./components/CallToAction"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <>
      <Header />

      <Hero
        title="Peluquería del Barrio"
        subtitle="Atención personalizada y sin turnos"
        ctaText="Reservá tu turno"
      />

      <Features
        items={[
          { title: "Cortes modernos", description: "Para todas las edades" },
          { title: "Sin espera", description: "Atendemos por orden de llegada" },
          { title: "Precios accesibles", description: "Calidad al mejor precio" },
        ]}
      />

      <CallToAction
        title="¿Querés un cambio de look?"
        buttonText="Escribinos ahora"
      />

      <Contact address="Av. Siempre Viva 123" phone="11-0000-0000" />

      <Footer />
    </>
  )
}
