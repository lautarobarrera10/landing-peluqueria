import React from "react"

type HeroProps = {
  title: string
  subtitle: string
  ctaText: string
}

export default function Hero({ title, subtitle, ctaText }: HeroProps) {
  return (
    <section className="py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">{title}</h1>
      <p className="text-lg mb-6">{subtitle}</p>
      <a
        target="_blank"
        href="https://api.whatsapp.com/send?phone=542996733521&text=Hola"
        className="inline-block bg-black text-white px-6 py-3 rounded"
      >
        {ctaText}
      </a>
    </section>
  )
}
