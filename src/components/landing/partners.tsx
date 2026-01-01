import { Logos3 } from "@/components/ui/logo-carousel"

const demoData = {
  heading: "Trusted by these companies",
  logos: [
    {
      id: "1",
      image: "/partners/jata.png",
      description: "JATA",
      className: "h-16 md:h-20 w-auto",
    },
    {
      id: "2",
      image: "/partners/nta.png",
      description: "NTA",
      className: "h-16 md:h-20 w-auto",
    },
    {
      id: "3",
      image: "/partners/ahk.png",
      description: "AHK",
      className: "h-16 md:h-20 w-auto",
    },
    {
      id: "4",
      image: "/partners/amcham.png",
      description: "AMCHAM",
      className: "h-16 md:h-20 w-auto",
    },
    {
      id: "5",  
      image: "/partners/ahk.png",
      description: "AHK",
      className: "h-16 md:h-20 w-auto",
    },
    {
      id: "6",
      image: "/partners/amcham.png",
      description: "AMCHAM",
      className: "h-16 md:h-20 w-auto",
    },
    {
      id: "7",
      image: "/partners/ahk.png",
      description: "AHK",
      className: "h-16 md:h-20 w-auto",
    },
    {
      id: "8",
      image: "/partners/amcham.png",
      description: "AMCHAM",
      className: "h-16 md:h-20 w-auto",
    },
    ],
};


export function Partners() {


  return (
    <section className="py-20 px-4 md:px-8 bg-[var(--brand-cream)]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            PARTNERS
          </span>
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
            OUR PARTNERS
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Pick your destination and start your Egypt experience now
          </p>
        </div>

        {/* Partner Logos Carousel */}
        <Logos3 {...demoData} />
      </div>
    </section>
  )
}
