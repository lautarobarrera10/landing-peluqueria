type ContactProps = {
  address: string
  phone: string
}

export default function Contact({ address, phone }: ContactProps) {
  return (
    <section className="max-w-6xl mx-auto py-16 text-center">
      <p className="mb-2">📍 {address}</p>
      <p>📞 {phone}</p>
    </section>
  )
}
