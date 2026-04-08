import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export function DashboardShowcase() {
  return (
    <section className="bg-muted/30 px-4 py-24 md:px-6 mb-[100px]">
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 bg-[#ff7b00cd] text-white text-md w-40 h-6 rounded-3xl">
            Smart.R AI
          </Badge>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-[#279389] md:text-6xl">
            An AI agent
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Analyzes your needs to quickly deliver the most relevant candidates.
          </p>
        </div>

        {/* Real Dashboard Image */}
        <div className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-xl">
            <div className="border-b bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-red-400" />
                <div className="size-3 rounded-full bg-yellow-400" />
                <div className="size-3 rounded-full bg-green-400" />
                <span className="ml-4 text-xs text-muted-foreground">
                  Smart.R Dashboard
                </span>
              </div>
            </div>

            {/* Your Local Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-b-xl">
              <Image
                src="/ai-system.png"
                alt="Smart.R Dashboard Preview"
                fill
                className="object-cover"
                priority
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#f3f3f3]/98 via-[#f3f3f3]/95 to-[#f3f3f3]/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}