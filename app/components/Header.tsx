export default function Header() {
  return (
    <header className="w-full border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <span className="font-bold text-lg">Nombre del negocio</span>
        <a
          href="https://wa.me/549XXXXXXXXXX"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          WhatsApp
        </a>
      </div>
    </header>
  )
}