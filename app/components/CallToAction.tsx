type CTAProps = {
  title: string
  buttonText: string
}

export default function CallToAction({ title, buttonText }: CTAProps) {
  return (
    <section className="bg-gray-100 py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <a
        href="https://wa.me/549XXXXXXXXXX"
        className="inline-block bg-green-600 text-white px-6 py-3 rounded"
      >
        {buttonText}
      </a>
    </section>
  )
}
