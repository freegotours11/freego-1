import { HomeIcon, UserIcon, MessageSquareIcon } from "lucide-react"

export const navItems = [
  {
    name: "Home",
    link: "/",
    icon: <HomeIcon className="h-4 w-4 text-neutral-500 dark:text-white" />,
  },
  {
    name: "About",
    link: "/about",
    icon: <UserIcon className="h-4 w-4 text-neutral-500 dark:text-white" />,
  },
  {
    name: "Contact",
    link: "/contact",
    icon: (
      <MessageSquareIcon className="h-4 w-4 text-neutral-500 dark:text-white" />
    ),
  },
]

// Landing page section navigation (anchor links)
// key is used with t(key) for translated display names
export const landingNavItems = [
  { key: "aboutUs", href: "#about-us" },
  { key: "packages", href: "/experiences" },
  { key: "destinations", href: "/destinations" },
  { key: "insiderPicks", href: "#insider-picks" },
  { key: "customerReviews", href: "/reviews" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
]

// Tourism navigation menu data
export const tourismNavItems = [
  {
    name: "Destinations",
    items: [
      {
        title: "Beach Resorts",
        description: "Relax on pristine beaches and enjoy luxury resorts",
        href: "#",
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop",
      },
      {
        title: "Mountain Adventures",
        description: "Explore breathtaking mountain ranges and hiking trails",
        href: "#",
        src: "https://images.unsplash.com/photo-1464822759844-d150adceeabf?w=400&h=300&fit=crop",
      },
      {
        title: "City Tours",
        description: "Discover vibrant cities and cultural landmarks",
        href: "#",
        src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop",
      },
      {
        title: "Desert Safaris",
        description: "Experience the magic of desert landscapes",
        href: "#",
        src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=300&fit=crop",
      },
    ],
  },
  {
    name: "Experiences",
    items: [
      {
        title: "Adventure Sports",
        description: "Thrilling activities for adrenaline seekers",
        href: "#",
        src: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=400&h=300&fit=crop",
      },
      {
        title: "Cultural Tours",
        description: "Immerse yourself in local traditions and heritage",
        href: "#",
        src: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=400&h=300&fit=crop",
      },
      {
        title: "Wildlife Safari",
        description: "Witness amazing wildlife in their natural habitat",
        href: "#",
        src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
      },
      {
        title: "Food & Wine",
        description: "Savor local cuisines and wine tasting experiences",
        href: "#",
        src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
      },
    ],
  },
  {
    name: "Travel Packages",
    items: [
      {
        title: "Weekend Getaways",
        description: "Perfect short trips for a quick escape",
        href: "#",
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      },
      {
        title: "Family Vacations",
        description: "Fun-filled packages for the whole family",
        href: "#",
        src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop",
      },
      {
        title: "Honeymoon Packages",
        description: "Romantic destinations for your special journey",
        href: "#",
        src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=300&fit=crop",
      },
      {
        title: "Group Tours",
        description: "Explore with friends and save more",
        href: "#",
        src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop",
      },
    ],
  },
  {
    name: "Services",
    items: [
      {
        title: "Flight Booking",
        description: "Book flights to destinations worldwide",
        href: "#",
        src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop",
      },
      {
        title: "Hotel Reservations",
        description: "Find the perfect accommodation for your stay",
        href: "#",
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
      },
      {
        title: "Travel Insurance",
        description: "Protect your journey with comprehensive coverage",
        href: "#",
        src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
      },
      {
        title: "Visa Assistance",
        description: "Get help with visa applications and documentation",
        href: "#",
        src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop",
      },
    ],
  },
]
