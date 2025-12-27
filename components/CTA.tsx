import Image from "next/image"

export default function CTA() {
  return (
    <section
      id="kontak"
      className="pt-24 pb-32 bg-gradient-to-r from-emerald-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION TITLE */}
        <div className="text-center mb-16">
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-emerald-900">
            Kontak Kami
          </h2>
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* TEXT CONTENT */}
          <div className="space-y-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Siap Melayani Kebutuhan Acara Anda
            </h3>
            <p className="text-gray-600 text-lg">
              Konsultasikan kebutuhan catering Anda sekarang,
              kami siap membantu dengan layanan profesional dan terbaik.
            </p>

            <a
              href="https://wa.me/6289644172926"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-full font-medium transition-transform transform hover:scale-105 hover:bg-emerald-700"
            >
              Hubungi via WhatsApp
            </a>
          </div>

          {/* IMAGE */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/anekasariutama.jpeg"
              alt="Food"
              width={500}
              height={350}
              className="object-cover w-full h-full"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
