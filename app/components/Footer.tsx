export default function Footer() {
  return (
    <footer className="border-t mt-20">
      <div className="max-w-6xl mx-auto p-6 text-sm text-gray-600">
        <p className="font-semibold">Nombre del negocio</p>
        <p>Dirección · Ciudad</p>
        <p>Tel: 11-0000-0000</p>
        <p className="mt-4">
          © {new Date().getFullYear()} Todos los derechos reservados
        </p>
      </div>
    </footer>
  )
}
