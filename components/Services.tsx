import { services } from "@/data/services"

export default function Services() {
  return (
    <section id="layanan-kami"className="py-24 bg-[#f7faf8]">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="max-w-xl mx-auto text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900">
            Layanan Kami
          </h2>
          <p className="mt-4 text-zinc-600">
            Kami menyediakan berbagai layanan catering profesional
            untuk berbagai kebutuhan acara Anda.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
          {services.map((item, i) => (
            <div
              key={i}
              className="
                group
                bg-white
                rounded-2xl
                p-7
                transition
                hover:-translate-y-1
                hover:shadow-xl
              "
            >
              {/* ICON */}
              <div
                className="
                  w-12 h-12
                  mb-5
                  rounded-full
                  bg-emerald-100
                  text-emerald-700
                  flex items-center justify-center
                  font-bold text-lg
                "
              >
                {i + 1}
              </div>

              {/* CONTENT */}
              <h3 className="font-bold text-lg text-zinc-900 mb-2">
                {item.title}
              </h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
