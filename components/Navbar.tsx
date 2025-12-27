"use client"

import { useState } from "react"
import Image from "next/image"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const menuItems = ["Home", "Layanan Kami", "Menu", "Kontak", "Tentang Kami"]
  const toSlug = (text: string) => text.toLowerCase().replace(/\s+/g, "-")

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-[#1F4D45]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative h-20 flex items-center">

            {/* LOGO */}
            <div className="flex items-center gap-3">
              <Image
                src="/logo-anekasari.png"
                alt="Aneka Sari Catering"
                width={64}
                height={64}
                className="h-18 w-auto"
                priority
              />
            </div>

            {/* MENU DESKTOP */}
            <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-10">
              {menuItems.map((item) => (
              <a
                key={item}
                href={`#${toSlug(item)}`}
                className="font-medium text-white/90 hover:text-[#E6C06A] transition"
              >
                {item}
              </a>
            ))}

            </nav>

            {/* CTA DESKTOP */}
            <div className="ml-auto hidden md:block">
              <a
                href="https://wa.me/6289644172926"
                className="bg-[#E6C06A] text-[#1F4D45] px-6 py-3 rounded-full font-bold hover:brightness-110 transition"
              >
                Pesan Sekarang
              </a>
            </div>

            {/* HAMBURGER MOBILE */}
            <button
              onClick={() => setOpen(!open)}
              className="ml-auto md:hidden text-white text-3xl"
              aria-label="Toggle menu"
            >
              ☰
            </button>

          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed top-20 left-0 w-full z-40
          bg-[#1F4D45]
          md:hidden
          transition-all duration-300
          ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}
        `}
      >
        <nav className="flex flex-col items-center gap-6 py-8">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setOpen(false)}
              className="text-white text-lg font-semibold hover:text-[#E6C06A]"
            >
              {item}
            </a>
          ))}

          <a
            href="https://wa.me/6289644172926"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold"
          >
            Pesan Sekarang
          </a>
        </nav>
      </div>
    </>
  )
}
