import Image from "next/image"

const menus = [
  { title: "Nasi Box Rendang Special", img: "/nasibox-rendang.png" },
  { title: "Nasi Box Ayam Suwir Bali", img: "/nasibox-ayamsuwir.png" },
  { title: "Nasi Box Bistik Klasik", img: "/nasibox-bistik.png" },
  { title: "Nasi Box Ayam Mentega Spesial", img: "/nasibox-ayam-mentega.png" },
  { title: "Nasi Box Kresengan Daging", img: "/nasibox-kresengan.png" },
  { title: "Nasi Box Filet Asam Manis", img: "/nasibox-filet-manis.png" }
]

export default function Menu() {
  return (
    <section id="menu" className="py-20 bg-[#1F4F46]">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="max-w-xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Aneka Sari Utama
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold text-white/90 mt-2">
            Signature Series
          </h3>

          <p className="mt-4 text-white/90 text-sm">
            Pilihan menu favorit pelanggan dengan rasa premium
            dan penyajian terbaik
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {menus.map((menu, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-lg transition"
            >
              {/* IMAGE */}
              <div className="relative aspect-[4/3]">
                <Image
                  src={menu.img}
                  alt={menu.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* TEXT */}
              <div className="absolute bottom-0 p-3">
                <h3 className="text-white font-semibold text-sm">
                  {menu.title}
                </h3>
                <p className="text-white/70 text-xs mt-0.5">
                  Best Signature
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
