import Hero from "@/components/Hero"
import Benefits from "@/components/Benefits"
import Menu from "@/components/Menu"
import CTA from "@/components/CTA"
import Navbar from "@/components/Navbar"
import Services from "@/components/Services"
import Testimonials from "@/components/Testimonials"
import Footer from "@/components/Footer"
import WhyUs from "@/components/WhyUs"
import About from "@/components/About"

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Menu />
      <WhyUs />
      <Testimonials />
      <CTA />
      <Navbar />
      <About />
      <Footer />
    </>
  )
}
