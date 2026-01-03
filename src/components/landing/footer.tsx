import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-[var(--brand-peach)] py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center">
          <div className="mb-8">
            <Image
              src="/logo-vertical.png"
              alt="Freego Logo"
              width={120}
              height={120}
              className="h-24 w-auto"
            />
          </div>
          <nav className="mb-8 flex flex-wrap justify-center gap-6 text-(--brand-green)">
            <a
              href="#"
              className="transition-colors hover:text-[var(--brand-green)]"
            >
              Home
            </a>
            <a
              href="#"
              className="transition-colors hover:text-[var(--brand-green)]"
            >
              About
            </a>
            <a
              href="#"
              className="transition-colors hover:text-[var(--brand-green)]"
            >
              Services
            </a>
            <a
              href="#"
              className="transition-colors hover:text-[var(--brand-green)]"
            >
              Products
            </a>
            <a
              href="#"
              className="transition-colors hover:text-[var(--brand-green)]"
            >
              Contact
            </a>
          </nav>
          <div className="mb-8 flex space-x-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-2xl text-(--brand-green) hover:bg-(--brand-green) hover:text-[var(--brand-blue)] transition-all"
            >
              <Facebook className="h-4 w-4" />
              <span className="sr-only">Facebook</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-2xl text-(--brand-green) hover:bg-(--brand-green) hover:text-[var(--brand-blue)] transition-all"
            >
              <Twitter className="h-4 w-4" />
              <span className="sr-only">Twitter</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-2xl text-(--brand-green) hover:bg-(--brand-green) hover:text-[var(--brand-blue)] transition-all"
            >
              <Instagram className="h-4 w-4" />
              <span className="sr-only">Instagram</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-2xl text-(--brand-green) hover:bg-(--brand-green) hover:text-[var(--brand-blue)] transition-all"
            >
              <Linkedin className="h-4 w-4" />
              <span className="sr-only">LinkedIn</span>
            </Button>
          </div>
          <div className="text-center">
            <p className="text-sm text-(--brand-green)/80">
              © {new Date().getFullYear()} Freego. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
