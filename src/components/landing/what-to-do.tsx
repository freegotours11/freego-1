/* eslint-disable @typescript-eslint/no-explicit-any */
import ExpandOnHover from "@/components/ui/expand-cards"
import { urlFor } from "@/lib/sanity/image"
import { ScatteredCirclePatterns } from "@/components/general/scattered-circle-patterns"

interface Activity {
  _id: string
  title: string
  description: string
  image: any
  whatsappLink: string
}

interface WhatToDoProps {
  activities?: Activity[]
}

// Fallback data if Sanity is not configured
const fallbackActivities = [
  {
    _id: "fallback-activity-1",
    title: "Nile River Cruise",
    description:
      "Experience the timeless beauty of the Nile on a luxurious cruise. Sail between Aswan and Luxor, passing ancient temples and traditional villages while enjoying world-class amenities and breathtaking sunsets.",
    image: "/insider1.png",
    whatsappLink: "https://wa.me/201066109968",
  },
  {
    _id: "fallback-activity-2",
    title: "Desert Safari Adventure",
    description:
      "Embark on an exhilarating desert safari through the golden dunes. Enjoy camel rides, traditional Bedouin experiences, and witness the stunning beauty of the Egyptian desert under the stars.",
    image: "/deserts-and-oaises.png",
    whatsappLink: "https://wa.me/201066109968",
  },
  {
    _id: "fallback-activity-3",
    title: "Red Sea Diving",
    description:
      "Dive into the crystal-clear waters of the Red Sea and discover vibrant coral reefs teeming with marine life. Perfect for both beginners and experienced divers seeking underwater adventures.",
    image: "/redsea.png",
    whatsappLink: "https://wa.me/201066109968",
  },
  {
    _id: "fallback-activity-4",
    title: "Ancient Temple Tours",
    description:
      "Explore the magnificent temples of Aswan and Luxor with expert guides. From Philae to Karnak, discover the secrets of ancient Egyptian civilization and marvel at architectural wonders.",
    image: "/insider2.png",
    whatsappLink: "https://wa.me/201066109968",
  },
  {
    _id: "fallback-activity-5",
    title: "Traditional Felucca Sailing",
    description:
      "Sail the Nile on a traditional felucca boat, experiencing Egypt as travelers have for centuries. Enjoy peaceful moments on the water with stunning views of the riverbanks and ancient monuments.",
    image: "/insider3.png",
    whatsappLink: "https://wa.me/201066109968",
  },
  {
    _id: "fallback-activity-6",
    title: "Aswan City Exploration",
    description:
      "Discover the charm of Aswan with its Nubian culture, vibrant markets, and stunning natural beauty. Visit the High Dam, explore Nubian villages, and experience authentic local life.",
    image: "/aswan.png",
    whatsappLink: "https://wa.me/201066109968",
  },
  {
    _id: "fallback-activity-7",
    title: "Valley of the Kings",
    description:
      "Journey into the legendary Valley of the Kings, where pharaohs were laid to rest. Explore beautifully decorated tombs and learn about ancient Egyptian burial practices and beliefs.",
    image: "/insider4.png",
    whatsappLink: "https://wa.me/201066109968",
  },
  {
    _id: "fallback-activity-8",
    title: "Mediterranean Coast",
    description:
      "Relax on pristine Mediterranean beaches and enjoy the coastal beauty of Egypt. Perfect for those seeking sun, sea, and relaxation after exploring ancient wonders.",
    image: "/med.png",
    whatsappLink: "https://wa.me/201066109968",
  },
]

export default function WhatToDo({ activities }: WhatToDoProps) {
  // Use Sanity data if available, otherwise fallback to static data
  const activitiesData =
    activities && activities.length > 0
      ? activities.map((activity) => ({
          _id: activity._id,
          title: activity.title,
          description: activity.description,
          image: activity.image
            ? urlFor(activity.image).url()
            : "/insider1.png",
          whatsappLink: activity.whatsappLink,
        }))
      : fallbackActivities
  return (
    <section className="py-12 md:py-24 lg:py-32 relative overflow-visible">
      {/* Heritage Pattern Background */}
      <div className="absolute inset-0 bg-brand-red/20" />
      {/* <div className="absolute inset-0 heritage-pattern opacity-[0.04]" /> */}
      <ScatteredCirclePatterns count={4} side="both" opacity={0.5} />

      <div className="relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 md:mb-10 lg:mb-16 px-4 md:px-6">
            <div className="flex flex-col gap-3 md:gap-4">
              <span className="text-xs md:text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Activities
              </span>
              <h2 className="text-2xl font-medium md:text-4xl lg:text-5xl">
                WHAT TO DO
              </h2>
              <p className="max-w-lg text-sm md:text-base text-muted-foreground">
                Discover unforgettable experiences in Aswan and Luxor. From
                ancient temples to modern adventures, explore a wide range of
                activities that will make your journey truly memorable.
              </p>
            </div>
          </div>
        </div>
        <ExpandOnHover items={activitiesData} />
      </div>
    </section>
  )
}
