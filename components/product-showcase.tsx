"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const showcaseImages = [
    {
        id: 1,
        url: "/system-image.png",
        title: "Powerful Dashboard",
        description: "Real-time insights and complete control in one place",
    },
    {
        id: 2,
        url: "/system-image-2.png",
        title: "Hiring board",
        description: "Real-time overview of metrics across everything you do"
    },
    {
        id: 3,
        url: "/system-image-3.png",
        title: "Customization",
        description: "Customize the system your own way.",
    },
]

export function ProductShowcase() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)

    // Faster autoplay: 1.5 seconds per slide
    useEffect(() => {
        if (!isAutoPlaying) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % showcaseImages.length)
        }, 2500)

        return () => clearInterval(interval)
    }, [isAutoPlaying])

    const goToSlide = (index: number) => {
        setCurrentIndex(index)
        setIsAutoPlaying(false)
        // Resume autoplay after 4 seconds when user clicks a dot
        setTimeout(() => setIsAutoPlaying(true), 4000)
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + showcaseImages.length) % showcaseImages.length)
        setIsAutoPlaying(false)
        setTimeout(() => setIsAutoPlaying(true), 4000)
    }

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % showcaseImages.length)
        setIsAutoPlaying(false)
        setTimeout(() => setIsAutoPlaying(true), 4000)
    }

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-screen-2xl px-4 md:px-6 lg:px-8">

                {/* Heading */}
                <div className="text-center mb-12">
                    {/* <h2 className="text-6xl md:text-7xl font-bold tracking-tight text-foreground mb-4">
                        See Smart.R in action
                    </h2>
                    <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#e3e3e3] backdrop-blur-md rounded-full text-sm font-medium text-black mb-0 mt-4">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        Live Demo
                    </div> */}
                </div>

                {/* Extra Large Showcase */}
                <div className="relative mx-auto">
                    <div className="relative aspect-[16/7] w-full max-w-[1600px] mx-auto rounded-3xl overflow-hidden border border-white/60 shadow-2xl shadow-black/10 bg-white">

                        {showcaseImages.map((image, index) => (
                            <div
                                key={image.id}
                                className={`absolute inset-0 transition-opacity duration-700 ${index === currentIndex ? "opacity-100" : "opacity-0"
                                    }`}
                            >
                                <img
                                    src={image.url}
                                    alt={image.title}
                                    className="w-full h-full object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#f3f3f3]/98 via-[#f3f3f3]/95  to-[#f3f3f3]/20" />
                                <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12 lg:p-16">
                                    <div className="text-center max-w-4xl">
                                        <h3 className="text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-bold text-[#279389] tracking-tighter drop-shadow-2xl mb-6">
                                            {image.title}
                                        </h3>
                                        <p className="text-2xl md:text-3xl lg:text-3xl text-[#000] drop-shadow-xl max-w-3xl mx-auto">
                                            {image.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center gap-4 mt-10">
                        {showcaseImages.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`h-3 rounded-full transition-all ${index === currentIndex
                                    ? "bg-muted-foreground w-12"
                                    : "bg-[#279389] w-3 hover:bg-muted-foreground/70"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}