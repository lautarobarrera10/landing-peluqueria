type Feature = {
  title: string
  description: string
}

type FeaturesProps = {
  items: Feature[]
}

export default function Features({ items }: FeaturesProps) {
  return (
    <section className="max-w-6xl mx-auto py-16 grid gap-8 md:grid-cols-3">
      {items.map((item, i) => (
        <div key={i} className="text-center">
          <h3 className="font-semibold mb-2">{item.title}</h3>
          <p className="text-sm text-gray-600">{item.description}</p>
        </div>
      ))}
    </section>
  )
}
