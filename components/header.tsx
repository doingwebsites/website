"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent">
      <div className="mx-auto mt-8 w-full max-w-2xl px-4 md:px-6">
        <div className="rounded-4xl border border-white/20 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 bg-[#e8e8e8]/70">
          <div className="flex h-14 items-center justify-between px-6">

            {/* Logo / Brand (optional - you can add one here if needed) */}
            {/* <div className="font-bold text-xl">YourLogo</div> */}

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10 ml-2">
              <Link
                href="#product"
                className="text-md font-medium text-black transition-colors hover:text-foreground"
              >
                Product
              </Link>
              <Link
                href="#pricing"
                className="text-md font-medium text-black transition-colors hover:text-foreground"
              >
                Pricing
              </Link>
              <Link
                href="#about"
                className="text-md font-medium text-black transition-colors hover:text-foreground"
              >
                About Us
              </Link>
            </nav>

            {/* Book a Demo Button - Always at the end on desktop */}
            <Link href="/" className="hidden md:block">
              <span className="text-md font-bold tracking-tight bg-[#279389] ml-8 h-14 w-full py-3 px-6 text-[#fff] rounded-tr-[50px] rounded-br-[50px] flex items-center justify-center">
                Book a Demo
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 w-full max-w-5xl px-4 md:hidden">
          <div className="rounded-3xl border border-white/20 p-6 backdrop-blur-xl bg-white/70">
            <nav className="flex flex-col gap-4">
              <Link
                href="#product"
                className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Product
              </Link>
              <Link
                href="#pricing"
                className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link
                href="#about"
                className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>

              {/* Book a Demo in Mobile Menu */}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4"
              >
                <span className="block text-xl font-bold tracking-tight bg-[#fff] py-4 px-6 text-[#4D39ED] rounded-2xl text-center">
                  Book a Demo
                </span>
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}