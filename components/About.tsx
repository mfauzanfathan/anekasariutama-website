export default function About() {
  return (
    <section id="tentang-kami" className="relative py-28 bg-[#1F4F46] text-white">

      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* BRAND */}
        <p className="text-[#E6C06A] font-semibold tracking-widest text-sm">
          ANEKA SARI UTAMA CATERING
        </p>

        {/* TITLE */}
        <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">
          Dipercaya Sejak 1999
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-6 text-white/90 leading-relaxed">
          Selama lebih dari dua dekade, kami telah melayani ribuan acara keluarga,
          komunitas, perkantoran, hingga instansi pendidikan. Dengan pengalaman
          panjang dan standar kualitas tinggi, setiap sajian kami hadir sebagai
          bentuk dedikasi terhadap rasa, kebersihan, dan kepuasan pelanggan.
        </p>

        {/* HIGHLIGHT BOX */}
        <div className="mt-12 bg-white text-[#1F4F46] rounded-2xl px-8 py-10 shadow-lg">

          <p className="text-lg font-semibold italic">
            “Kami hadir untuk setiap momen penting Anda”
          </p>

          <div className="mt-6 border-t border-[#1F4F46]/20 pt-6">
            <p className="text-sm leading-relaxed">
              Aneka Sari Utama telah dipercaya untuk menyajikan lebih dari
              <span className="font-bold"> 10.000+ </span>
              box nasi dan hidangan prasmanan di berbagai acara keluarga,
              kantor, hingga kampus.
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

          <div>
            <p className="text-3xl font-extrabold text-[#E6C06A]">25+</p>
            <p className="mt-2 text-sm text-white/80">
              Tahun Pengalaman
            </p>
          </div>

          <div>
            <p className="text-3xl font-extrabold text-[#E6C06A]">10.000+</p>
            <p className="mt-2 text-sm text-white/80">
              Pesanan Terselesaikan
            </p>
          </div>

          <div>
            <p className="text-3xl font-extrabold text-[#E6C06A]">100%</p>
            <p className="mt-2 text-sm text-white/80">
              Kepuasan Pelanggan
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
