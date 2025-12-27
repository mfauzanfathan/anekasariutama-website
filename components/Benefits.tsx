const items = [
  "Menu Beragam",
  "Bahan Segar",
  "Harga Terjangkau",
  "Pelayanan Cepat",
  "Porsi Pas",
  "Higienis",
  "Custom Menu",
  "Pengiriman Tepat"
]

export default function Benefits() {
  return (
    <section className="pt-20 md:pt-28 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="
                bg-[#eef3ea]
                rounded-2xl
                p-6
                text-center
              "
            >
              <div className="w-10 h-10 mx-auto mb-4 bg-emerald-600 text-white rounded-full flex items-center justify-center">
                ✓
              </div>
              <p className="font-semibold text-zinc-800">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
