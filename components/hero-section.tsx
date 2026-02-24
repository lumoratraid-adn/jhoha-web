"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

const heroImages = [
  { src: "/images/product-2.png", alt: "Teal Floral Kaftan", label: "Kaftans" },
  { src: "/images/product-3.png", alt: "Blue Rose Maxi Nighty", label: "Maxi Nighties" },
  { src: "/images/product-6.png", alt: "Black Dahlia Nighty", label: "V Neck Collection" },
]

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full bg-background overflow-hidden">
      {/* ---- MOBILE: Tight Box Hero ---- */}
      <div className="md:hidden pt-2 px-3 pb-6">
        <div className="relative h-[50vh] min-h-[360px] rounded-2xl overflow-hidden shadow-xl border border-accent/10">
          <div className="absolute inset-0 animate-ken-burns">
            <Image
              src={heroImages[0].src}
              alt={heroImages[0].alt}
              fill
              className="object-cover object-[center_30%]"
              sizes="95vw"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent" />

          <div className="absolute inset-0 p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-sans font-black">JOOHAA LUXE</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map((s) => (
                    <svg key={s} xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-accent/80">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-4xl text-white leading-tight tracking-tight">
                Everyday<br /><span className="italic text-accent ml-2">Elegance</span>
              </h1>
              <Link href="/shop" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-accent text-accent-foreground text-[10px] tracking-[0.2em] uppercase font-sans font-black rounded-xl shadow-lg shadow-accent/20 active:scale-95 transition-all">
                Shop With Us
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ---- DESKTOP: Refined Split View ---- */}
      <div className="hidden md:flex relative h-[85vh] min-h-[580px] items-center bg-[#fdfaf6]">
        {/* Left Side: Content */}
        <div className="w-1/2 px-12 lg:px-24 xl:px-32 z-10">
          <div className="max-w-lg">


            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl text-primary leading-[1.0] tracking-tight mb-6">
              Everyday Wear,
              <br />
              <em className="italic text-accent">Made Beautiful</em>
            </h1>



            <Link
              href="/shop"
              className="group inline-flex items-center gap-4 px-10 py-4 bg-primary text-primary-foreground text-[10px] tracking-[0.3em] uppercase font-sans font-black rounded-sm transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-2xl hover:shadow-accent/20 hover:-translate-y-1"
            >
              Shop With Us
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
            </Link>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="absolute right-0 top-0 w-1/2 h-full">
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={heroImages[activeIndex].src}
              alt={heroImages[activeIndex].alt}
              fill
              className="object-cover object-[center_30%] animate-ken-burns transition-opacity duration-1000"
              sizes="50vw"
              priority
            />
            <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#fdfaf6] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
