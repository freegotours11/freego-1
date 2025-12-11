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
