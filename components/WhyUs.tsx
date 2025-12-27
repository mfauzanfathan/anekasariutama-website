import {
  CheckCircle,
  BookOpen,
  Utensils,
  Users,
  ShieldCheck,
  CookingPot,
} from "lucide-react"

export default function WhyUs() {
  return (
    <section className="relative py-20 bg-[#F9F7F2] overflow-hidden">
      {/* Background pattern (opsional) */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('/pattern-food.png')] bg-repeat" />

      <div className="relative max-w-4xl mx-auto px-5">
        {/* Title */}
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-emerald-900 mb-12">
          Kenapa Aneka Sari Utama?
        </h2>

        {/* List */}
        <div className="space-y-5">
          <Item
            icon={<BookOpen size={22} />}
            text="Resep keluarga sejak 1999"
          />
          <Item
            icon={<Utensils size={22} />}
            text="Menu lengkap & variatif"
          />
          <Item
            icon={<Users size={22} />}
            text="Bisa porsi ribuan"
          />
          <Item
            icon={<ShieldCheck size={22} />}
            text="Halal & terjamin kualitas"
          />
          <Item
            icon={<CookingPot size={22} />}
            text="Tim dapur berpengalaman"
          />
          <Item
            icon={<CheckCircle size={22} />}
            text="Kualitas selalu terjaga"
          />
        </div>
      </div>
    </section>
  )
}

function Item({
  icon,
  text,
}: {
  icon: React.ReactNode
  text: string
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      {/* Left pill */}
      <div className="flex items-center gap-3 bg-[#D6B15B] text-white rounded-full px-6 py-4 shadow-md w-full">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20">
          {icon}
        </div>
        <span className="font-semibold text-sm sm:text-base">
          {text}
        </span>
      </div>

      {/* Check */}
      <div className="flex-shrink-0">
        <CheckCircle className="w-9 h-9 text-green-500" />
      </div>
    </div>
  )
}
