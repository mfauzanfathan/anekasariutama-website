export default function Hero() {
  return (
    <section
    id="home"  
    className="
        relative
        pt-24 md:pt-32
        pb-32 md:pb-40
        bg-[url('/hero-food.png')]
        bg-cover bg-center
      "
    >
      {/* OVERLAY */}
        <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-emerald-50/80 via-white/40 to-transparent" />


      <div className="relative max-w-7xl mx-auto px-5">
        <div
          className="
            max-w-xl
            mx-auto md:mx-0
            text-center md:text-left
          "
        >
          <span className="text-emerald-700 font-semibold text-sm">
            Home Made & Higienis
          </span>

          <h1
            className="
              mt-3
              text-2xl sm:text-3xl md:text-5xl
              font-extrabold
              leading-tight
              text-zinc-900
            "
          >
            Best Catering <br className="hidden md:block" />
            for Your Event
          </h1>

          <p className="mt-4 text-sm sm:text-base text-zinc-700">
            Menyediakan catering lezat untuk acara keluarga, kantor,
            dan pernikahan dengan rasa premium.
          </p>

          <div
            className="
              mt-7
              flex flex-col sm:flex-row
              gap-4
            "
          >
            <a
              href="https://wa.me/6289644172926"
              className="
                bg-emerald-600 text-white
                px-6 py-3
                rounded-full
                font-semibold
                text-center
                hover:bg-emerald-700
                transition
              "
            >
              Order Sekarang
            </a>

            <a
              href="/brosur-anekasari.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
  px-6 py-3
  rounded-full
  font-semibold
  text-white
  border border-white
  bg-white/20
  backdrop-blur
  hover:bg-white
  hover:text-emerald-700
  transition-all duration-300
"
            >
              Lihat Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
