"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    {
      src: "/smart-logo.png",
      alt: "Smart.R Logo",
    },
    {
      src: "/recruitment.png",   
      alt: "Smart.R Product",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-6 md:py-32 lg:py-35">
      <div className="container mx-auto text-center">
        <div className="mx-auto max-w-4xl">

          <div className="mb-6 flex justify-center relative h-16 md:h-[60px]">
            {images.map((image, index) => (
              <div
                key={index}
                className={`absolute transition-opacity duration-1000 ${
                  currentImage === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={220}
                  height={80}
                  className="h-16 w-64 md:h-[50px] rounded-3xl border border-white/80 shadow-sm"
                  priority
                />
              </div>
            ))}
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl xl:text-8xl">
            The All-in-One
            <br />
            AI-Powered ATS.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-[#636363] md:text-2xl">
            From candidate sourcing to hire in one go.
          </p>
          <p className="mx-auto max-w-2xl text-pretty font-bold text-lg text-[#636363] md:text-2xl">
            Built by recruiters, for recruiters
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button className="min-w-[160px] rounded-full px-12 py-6 text-md bg-[#279389] hover:bg-[#279388bb] shadow-lg shadow-black/5 backdrop-blur-xl">
              See our plans
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}