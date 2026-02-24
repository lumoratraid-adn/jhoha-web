"use client"

import Image from "next/image"
import Link from "next/link"

const categories = [
  { label: "Round Neck", short: "RN", image: "/images/product-1.png" },
  { label: "Pajama Set", short: "PS", image: "/images/product-4.png" },
  { label: "V Neck Full", short: "VF", image: "/images/product-6.png" },
  { label: "Normal Nighty", short: "NN", image: "/images/product-3.png" },
  { label: "Full Sleeves", short: "FS", image: "/images/product-5.png" },
  { label: "V Neck Ankle", short: "VA", image: "/images/product-2.png" },
  { label: "Feeding Friendly", short: "FF", image: "/images/product-7.png" },
  { label: "Lace Detailed", short: "LD", image: "/images/product-8.png" },
]

export function CategoryChips() {
  return (
    <section className="py-4 md:py-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Mobile - Horizontal scroll with REAL product image circles */}
        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 px-4">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                href={`/shop?category=${encodeURIComponent(cat.label.toLowerCase())}`}
                className="flex flex-col items-center gap-2 flex-shrink-0 group"
              >
                {/* Circle with real product image */}
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent/30 group-hover:border-accent transition-all duration-200 shadow-md relative bg-secondary">
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    className="object-cover object-[center_30%] group-hover:scale-110 transition-transform duration-300"
                    sizes="64px"
                  />
                </div>
                <span className="text-[10px] font-sans text-foreground/60 text-center w-[64px] leading-tight line-clamp-2 group-hover:text-accent transition-colors">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop - Pill chips */}
        <div className="hidden md:flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              href={`/shop?category=${encodeURIComponent(cat.label.toLowerCase())}`}
              className="px-5 py-2.5 border border-border rounded-full text-xs tracking-[0.1em] uppercase text-foreground/70 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 font-sans"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
