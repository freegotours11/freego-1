/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { GlowingEffect } from "@/components/ui/glowing-effect"
import Image from "next/image"
import { urlFor } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"

interface Partner {
  _id: string
  description: string
  image: any
  order?: number
}

interface PartnersProps {
  partners?: Partner[]
}

// Fallback data if Sanity is not configured
const fallbackPartners = [
  {
    id: "1",
    image: "/partners/jata.jpg",
    description: "JATA",
  },
  {
    id: "2",
    image: "/partners/nta.jpg",
    description: "NTA",
  },
  {
    id: "3",
    image: "/partners/ahk.png",
    description: "AHK",
  },
  {
    id: "4",
    image: "/partners/amcham.png",
    description: "AMCHAM",
  },
  {
    id: "5",
    image: "/partners/ustora.jpg",
    description: "Ustora",
  },
  {
    id: "6",
    image: "/partners/italianchamber.png",
    description: "Italian Chamber",
  },
  {
    id: "7",
    image: "/partners/iata.png",
    description: "IATA",
  },
  {
    id: "8",
    image: "/partners/drv.png",
    description: "DRV",
  },
]

export function Partners({ partners }: PartnersProps) {
  // Use Sanity data if available, otherwise fallback to static data
  const partnersData =
    partners && partners.length > 0
      ? partners.map((partner) => ({
          id: partner._id,
          image: partner.image
            ? urlFor(partner.image).url()
            : "/partners/jata.jpg",
          description: partner.description,
        }))
      : fallbackPartners
  return (
    <section className="relative py-20 px-4 md:px-8 overflow-visible">
      <ScatteredCirclePatterns count={2} side="both" opacity={0.5} />
      {/* Section Header */}
      <div className="relative z-20 max-w-7xl mx-auto flex flex-col gap-4 mb-10">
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
      <div
        className="relative z-20 max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 rounded-lg bg-transparent"
        style={{ overflow: "visible" }}
      >
        {partnersData.map((partner) => {
          // Build border classes dynamically (without hover scale on outer to avoid border clipping)
          const borderClasses = [
            "bg-white border",
            "relative cursor-pointer group",
          ]
            .filter(Boolean)
            .join(" ")

          return (
            <div
              key={partner.id}
              className={borderClasses}
              style={{ overflow: "visible", borderRadius: 0 }}
            >
              <div
                className="relative h-full w-full overflow-visible"
                style={{ isolation: "isolate" }}
              >
                <GridItem
                  icon={
                    <Image
                      src={partner.image}
                      alt={partner.description}
                      width={100}
                      height={100}
                      className="object-contain"
                    />
                  }
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

interface GridItemProps {
  icon: React.ReactNode
}

const GridItem = ({ icon }: GridItemProps) => {
  return (
    <li className="list-none">
      <div
        className="relative h-full p-2 md:p-3 border-2 border-transparent hover:border-primary transition-all duration-300 ease-in-out"
        style={{ borderRadius: 0 }}
      >
        <GlowingEffect
          blur={0}
          borderWidth={3}
          spread={80}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden p-6 md:p-6">
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="transition-all duration-300 ease-in-out group-hover:scale-[1.05]">
              {icon}
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

// const partners = [
//   {
//     id: "1",
//     image: "/partners/jata.jpg",
//     description: "JATA",
//   },
//   {
//     id: "2",
//     image: "/partners/nta.jpg",
//     description: "NTA",
//   },
//   {
//     id: "3",
//     image: "/partners/ahk.png",
//     description: "AHK",
//   },
//   {
//     id: "4",
//     image: "/partners/amcham.png",
//     description: "AMCHAM",
//   },
//   {
//     id: "5",
//     image: "/partners/ustora.jpg",
//     description: "Ustora",
//   },
//   {
//     id: "6",
//     image: "/partners/italianchamber.png",
//     description: "Italian Chamber",
//   },
//   {
//     id: "7",
//     image: "/partners/iata.png",
//     description: "IATA",
//   },
//   {
//     id: "8",
//     image: "/partners/drv.png",
//     description: "DRV",
//   },
// ]

// export function Partners() {
//   return (
//     <section className="py-20 max-w-7xl mx-auto px-4">
//       {/* Section Header */}
//       <div className="px-4 md:px-8 mb-10">
//         <div className="flex flex-col gap-4">
//           <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
//             PARTNERS
//           </span>
//           <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
//             OUR PARTNERS
//           </h2>
//           <p className="max-w-lg text-muted-foreground">
//             Pick your destination and start your Egypt experience now
//           </p>
//         </div>
//       </div>

//       {/* Partner Logos Grid */}
// <div className="rounded-xl p-4 md:p-6">
//   <div
//     className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 border border-[#E0E0E0] rounded-lg bg-transparent"
//     style={{ overflow: "visible" }}
//   >
// {partners.map((partner, index) => {
//   // Calculate borders based on position for responsive grids
//   const totalItems = partners.length
//   const lgCols = 4
//   const mdCols = 3
//   const smCols = 2

//   // Determine if item is in last row for each breakpoint
//   const lgRows = Math.ceil(totalItems / lgCols)
//   const mdRows = Math.ceil(totalItems / mdCols)
//   const smRows = Math.ceil(totalItems / smCols)

//   const lgCurrentRow = Math.floor(index / lgCols)
//   const mdCurrentRow = Math.floor(index / mdCols)
//   const smCurrentRow = Math.floor(index / smCols)

//   // Determine if item is in last row for each breakpoint
//   const isInLgLastRow = lgCurrentRow === lgRows - 1
//   const isInMdLastRow = mdCurrentRow === mdRows - 1
//   const isInSmLastRow = smCurrentRow === smRows - 1

//   // Determine if item is last in its row for each breakpoint
//   const isLgLastInRow = (index + 1) % lgCols === 0
//   const isMdLastInRow = (index + 1) % mdCols === 0
//   const isSmLastInRow = (index + 1) % smCols === 0

//   // Build border classes dynamically (without hover scale on outer to avoid border clipping)
//   const borderClasses = [
//     "bg-white min-h-[120px] md:min-h-[140px] p-6 md:p-8",
//     "relative cursor-pointer group rounded-none",
//     "border-b border-[#E0E0E0]",
//     isInSmLastRow ? "sm:border-b-0" : "",
//     isInMdLastRow ? "md:border-b-0" : "",
//     isInLgLastRow ? "lg:border-b-0" : "",
//     !isSmLastInRow ? "sm:border-r sm:border-[#E0E0E0]" : "",
//     !isMdLastInRow ? "md:border-r md:border-[#E0E0E0]" : "",
//     !isLgLastInRow ? "lg:border-r lg:border-[#E0E0E0]" : "",
//   ]
//     .filter(Boolean)
//     .join(" ")

//   return (
// <div
//   key={partner.id}
//   className={borderClasses}
//   style={{ overflow: "visible" }}
// >
//   <div
//     className="relative h-full w-full overflow-visible"
//     style={{ isolation: "isolate" }}
//   >
//                   <GlowingEffect
//                     blur={0}
//                     spread={80}
//                     variant="default"
//                     glow={false}
//                     disabled={false}
//                     movementDuration={0.3}
//                     borderWidth={2}
//                     proximity={64}
//                     inactiveZone={0.01}
//                   />
// <div className="relative flex h-full w-full items-center justify-center">
//   <div className="transition-all duration-300 ease-in-out group-hover:scale-[1.05]">
//     <img
//       src={partner.image}
//       alt={partner.description}
//       className="h-12 md:h-16 lg:h-20 w-auto object-contain max-w-full"
//     />
//   </div>
// </div>
//                 </div>
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </section>
//   )
// }
