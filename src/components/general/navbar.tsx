"use client";
import React, { useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  Transition,
} from "motion/react";
import { cn } from "@/lib/utils";
import { tourismNavItems } from "@/data";
import Image from "next/image";
import Link from "next/link";
import {
  Menu as MenuIcon,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Thermometer,
} from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

// Temperature data for cities
const cityTemperatures = [
  { name: "Aswan", temp: 32 },
  { name: "Cairo", temp: 28 },
  { name: "Luxor", temp: 35 },
];

// Temperature Widget Component
const TemperatureWidget = () => {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
      <Thermometer className="w-4 h-4 text-white shrink-0" />
      <div className="flex items-center gap-3">
        {cityTemperatures.map((city, idx) => (
          <div
            key={city.name}
            className="flex items-center gap-1 text-white text-sm"
          >
            <span className="font-medium">{city.temp}°</span>
            <span className="text-white/70 text-xs">{city.name}</span>
            {idx < cityTemperatures.length - 1 && (
              <span className="text-white/30 mx-1">•</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

function MenuItem({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative ">
      <motion.p
        transition={{ duration: 0.3 }}
        className="cursor-pointer text-white hover:text-[var(--brand-peach)] transition-colors"
      >
        {item}
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition as Transition}
        >
          {active === item && (
            <div className="absolute top-[calc(100%_+_1.2rem)] left-1/2 transform -translate-x-1/2 pt-4">
              <motion.div
                transition={transition as Transition}
                layoutId="active" // layoutId ensures smooth animation
                className="bg-white dark:bg-black backdrop-blur-sm rounded-2xl overflow-hidden border border-[var(--brand-peach)] dark:border-white/[0.2] shadow-xl"
              >
                <motion.div
                  layout // layout ensures smooth animation
                  className="w-max h-full p-4"
                >
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function Menu({
  setActive,
  children,
  className,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <nav
      onMouseLeave={() => setActive(null)} // resets the state
      className={
        className ||
        "relative rounded-full border border-transparent dark:bg-black dark:border-white/[0.2] bg-white shadow-input flex justify-center space-x-4 px-8 py-6"
      }
    >
      {children}
    </nav>
  );
}

const ProductItem = ({
  title,
  description,
  href,
  src,
  preventNavigation = false,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
  preventNavigation?: boolean;
}) => {
  const handleClick = (e: React.MouseEvent) => {
    if (preventNavigation) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const content = (
    <div className="flex space-x-2 cursor-pointer group">
      <Image
        src={src}
        width={140}
        height={70}
        alt={title}
        className="shrink-0 rounded-xl shadow-2xl group-hover:shadow-[var(--brand-green)]/20 transition-shadow"
      />
      <div>
        <h4 className="text-xl font-bold mb-1 text-black dark:text-white group-hover:text-[var(--brand-green)] transition-colors">
          {title}
        </h4>
        <p className="text-neutral-700 text-sm max-w-40 dark:text-neutral-300">
          {description}
        </p>
      </div>
    </div>
  );

  if (preventNavigation) {
    return (
      <div onClick={handleClick} className="block">
        {content}
      </div>
    );
  }

  return <Link href={href}>{content}</Link>;
};

// Mobile menu item component
const MobileProductItem = ({
  title,
  description,
  href,
  src,
  onClose,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
  onClose: () => void;
}) => {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-colors"
    >
      <Image
        src={src}
        width={60}
        height={40}
        alt={title}
        className="shrink-0 rounded-lg object-cover w-[60px] h-[40px]"
      />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-white truncate">{title}</h4>
        <p className="text-xs text-white/60 line-clamp-1">{description}</p>
      </div>
    </Link>
  );
};

export default function FloatingNav({ className }: { className?: string }) {
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (typeof latest === "number") {
      setScrolled(latest > 0);
    }
  });

  return (
    <div
      className={cn(
        "fixed top-0 left-0 right-0 w-full transition-colors duration-300 md:py-5 py-2",
        scrolled ? "md:bg-black/60" : "bg-transparent",
        mobileOpen ? "z-50" : "z-[5000]",
        className
      )}
    >
      {/* Desktop Navigation */}
      <div className="hidden md:flex w-full max-w-5xl mx-auto items-center justify-between">
          {/* Logo */}
          <Link href="/" className="shrink-0 mr-4">
            <Image
              src="/logo.png"
              alt="Freego"
              width={100}
              height={32}
              className="h-12 w-auto"
            />
          </Link>
        <Menu
          setActive={setActive}
          className="flex py-2"
        >
          <div className="flex items-center justify-center space-x-4 text-lg">
            {tourismNavItems.map((navItem, idx) => (
              <MenuItem
                key={`nav-${idx}`}
                setActive={setActive}
                active={active}
                item={navItem.name}
              >
                <div className="grid grid-cols-2 gap-4 p-4">
                  {navItem.items.map((item, itemIdx) => (
                    <ProductItem
                      key={`item-${idx}-${itemIdx}`}
                      title={item.title}
                      description={item.description}
                      href={item.href}
                      src={item.src}
                      preventNavigation={true}
                    />
                  ))}
                </div>
              </MenuItem>
            ))}
          </div>
        </Menu>
        {/* Temperature Widget */}
        <TemperatureWidget />
        {/* Social Media Icons */}
        <div className="flex gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-[var(--brand-green)] hover:border-[var(--brand-green)] transition-all duration-300 hover:scale-110"
              aria-label={social.label}
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden flex items-center justify-between mx-4 px-4 py-2 backdrop-blur-xl rounded-lg border border-white/20 shadow-lg",
          scrolled ? "bg-black/60" : "bg-transparent",
        )}
      >
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.png"
            alt="Freego"
            width={80}
            height={26}
            className="h-8 w-auto"
          />
        </Link>

        {/* Mobile Menu Trigger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              className="p-2 rounded-xl hover:bg-[var(--brand-peach)]/20 transition-colors"
              aria-label="Open menu"
            >
              <MenuIcon className="w-6 h-6 text-white/50" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[85vw] sm:w-[350px] bg-black/80 backdrop-blur-xl border-l border-white/20 p-0"
          >
            <SheetHeader className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <Image
                    src="/logo.png"
                    alt="Freego"
                    width={80}
                    height={26}
                    className="h-8 w-auto brightness-0 invert"
                  />
                </Link>
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              </div>
            </SheetHeader>

            {/* Mobile Menu Content */}
            <div className="flex flex-col h-[calc(100%-80px)]">
              <div className="flex-1 overflow-y-auto py-4 px-2">
                <Accordion type="single" collapsible className="w-full">
                  {tourismNavItems.map((navItem, idx) => (
                    <AccordionItem
                      key={`mobile-nav-${idx}`}
                      value={navItem.name}
                      className="border-b border-white/10"
                    >
                      <AccordionTrigger className="px-3 py-4 text-base font-medium text-white hover:text-[var(--brand-peach)] hover:no-underline">
                        {navItem.name}
                      </AccordionTrigger>
                      <AccordionContent className="pb-2">
                        <div className="flex flex-col gap-1">
                          {navItem.items.map((item, itemIdx) => (
                            <MobileProductItem
                              key={`mobile-item-${idx}-${itemIdx}`}
                              title={item.title}
                              description={item.description}
                              href={item.href}
                              src={item.src}
                              onClose={() => setMobileOpen(false)}
                            />
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Mobile Social Media Icons */}
              <div className="p-4 border-t border-white/10">
                <div className="flex justify-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-[var(--brand-green)] hover:border-[var(--brand-green)] transition-all duration-300 hover:scale-110"
                      aria-label={social.label}
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
