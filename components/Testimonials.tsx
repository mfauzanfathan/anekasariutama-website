export default function Testimonials() {
  return (
    <section className="relative py-20 bg-[#E6C067] overflow-hidden">
      {/* Background pattern (opsional) */}
      <div className="absolute inset-0 opacity-10 bg-[url('/pattern-food.png')] bg-repeat" />

      <div className="relative max-w-4xl mx-auto px-5">
        {/* Judul */}
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-white mb-12">
          Apa kata mereka ?
        </h2>

        {/* LIST TESTIMONI */}
        <div className="space-y-6">
          {/* ITEM 1 */}
          <div className="flex items-start gap-4 bg-[#1F4F46] rounded-2xl px-6 py-5 text-white shadow-lg">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden">
              <img
                src="/astra-logo.png"
                alt="Astra Life"
                className="w-9 h-9 object-contain"
              />
            </div>

            <div>
              <p className="italic leading-relaxed">
                “Kami sangat puas dengan Aneka Sari Utama Catering… Makanan
                enak, fresh, variatif, dan selalu tepat waktu.”
              </p>
              <p className="mt-3 font-semibold text-sm opacity-90">
                – PT Asuransi Jiwa Astra
              </p>
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="flex items-start gap-4 bg-[#1F4F46] rounded-2xl px-6 py-5 text-white shadow-lg">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden">
              <img
                src="/trisakti-logo.jpg"
                alt="Trisakti"
                className="w-9 h-9 object-contain"
              />
            </div>

            <div>
              <p className="italic leading-relaxed">
                “Cita rasa dan pelayanan yang autentik dan responsif.”
              </p>
              <p className="mt-3 font-semibold text-sm opacity-90">
                – Sekolah Tinggi Pariwisata Trisakti
              </p>
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="flex items-start gap-4 bg-[#1F4F46] rounded-2xl px-6 py-5 text-white shadow-lg">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden">
              <img
                src="/oto-logo.jpg"
                alt="Oto Multiartha"
                className="w-9 h-9 object-contain"
              />
            </div>

            <div>
              <p className="italic leading-relaxed">
                “Layanan catering kantor berkualitas & terpercaya. Sekarang
                selalu pakai Aneka Sari Utama.”
              </p>
              <p className="mt-3 font-semibold text-sm opacity-90">
                – Oto Multiartha
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
