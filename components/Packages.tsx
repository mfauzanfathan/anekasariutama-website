import { packages } from "@/data/packages"

export default function Packages() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Paket Catering
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((item, i) => (
            <div
              key={i}
              className={`rounded-xl border p-6 bg-white ${
                i === 1 ? "border-emerald-500 scale-105" : ""
              }`}
            >
              <h3 className="text-xl font-semibold mb-3">{item.name}</h3>

              <p className="text-2xl font-bold text-emerald-600 mb-4">
                {item.price}
              </p>

              <ul className="text-gray-600 text-sm mb-6 space-y-1">
                {item.items.map((menu, idx) => (
                  <li key={idx}>• {menu}</li>
                ))}
              </ul>

              <a
                href="https://wa.me/628xxxxxxxxx"
                className="block text-center bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600"
              >
                Pesan Paket
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
