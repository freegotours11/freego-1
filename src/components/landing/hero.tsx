"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Route, Plane, CarFront, Building2, Ship, MapPin, Calendar, User, Search, Plus, Minus, Home } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    text: ["BETWEEN SHADOW", "AND LIGHT"],
  },
  {
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80",
    text: ["SILENCE SPEAKS", "THROUGH FORM"],
  },
  {
    img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80",
    text: ["ESSENCE BEYOND", "PERCEPTION"],
  },
  {
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    text: ["TRUTH IN", "EMPTINESS"],
  },
  {
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80",
    text: ["SURRENDER TO", "THE VOID"],
  },
];
const services = [
  {
    name: "Packages",
    icon: Route,
    link: "/",
  },
  {
    name: "Day Trips & Excursions",
    icon: Plane,
    link: "/",
  },
  {
    name: "Transfers",
    icon: CarFront,
    link: "/",
  },
  {
    name: "Hotels",
    icon: Building2,
    link: "/",
  },
  {
    name: "Nile Cruises",
    icon: Ship,
    link: "/",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [activeServiceIndex, setActiveServiceIndex] = useState<number | null>(null);
  const [rotatingIconIndex, setRotatingIconIndex] = useState<number | null>(null);
  
  // Form state
  const [date, setDate] = useState<Date>();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [child, setChild] = useState(0);
  const [participant, setParticipant] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(2);
  const [nationality, setNationality] = useState<string>("");
  const [destination, setDestination] = useState<string>("");

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const handleServiceClick = (index: number) => {
    if (index === 0) {
      // Packages navigates to home, don't open form
      return;
    }

    // If clicking the same service, close the form
    if (activeServiceIndex === index && activeServiceIndex !== null) {
      setActiveServiceIndex(null);
      return;
    }

    // Trigger rotation animation
    setRotatingIconIndex(index);
    setTimeout(() => {
      setRotatingIconIndex(null);
    }, 800);

    // Set active service and open form
    setActiveServiceIndex(index);
  };

  // Close form when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (activeServiceIndex !== null && !target.closest('.services-bar') && !target.closest('.filter-form')) {
        setActiveServiceIndex(null);
      }
    };

    if (activeServiceIndex !== null) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [activeServiceIndex]);

  return (
    <div className="relative w-full h-screen overflow-x-hidden overflow-y-visible">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.img})` }}
          >
            <div className="absolute inset-0 bg-black/30 flex items-end justify-start pb-16 md:pb-24 pl-8 md:pl-16">
              <div className="space-y-4 md:space-y-6">
                {slide.text.map((t, j) => (
                  <span
                    key={j}
                    className="block text-white text-4xl md:text-6xl lg:text-8xl font-bold tracking-wider uppercase drop-shadow-2xl"
                  >
                    {t}
                  </span>
                ))}
                <button
                  className="mt-6 px-6 py-3 md:px-8 md:py-4 bg-[var(--brand-red)] text-white rounded-2xl font-semibold text-sm md:text-lg hover:scale-110 hover:bg-[var(--brand-orange)] transition-all cursor-pointer backdrop-blur-sm shadow-lg"
                  aria-label="Discover more"
                >
                  Discover
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-[var(--brand-peach)]/30 hover:bg-[var(--brand-orange)]/50 backdrop-blur-sm rounded-2xl p-3 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-[var(--brand-peach)]/30 hover:bg-[var(--brand-orange)]/50 backdrop-blur-sm rounded-2xl p-3 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--brand-peach)]/50"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Counter */}
      {/* <div className="absolute bottom-24 md:bottom-28 left-1/2 -translate-x-1/2 z-20 bg-(--brand-red) backdrop-blur-sm md:px-6 md:py-3 px-4 py-2 rounded-2xl text-white text-sm font-mono tracking-wider">
        0{current + 1} / 0{slides.length}
      </div> */}

      {/* Services Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 services-bar">
        <div className="bg-black/50 backdrop-blur-sm">
          <div className="flex items-center justify-center gap-2 md:gap-4 lg:gap-6 px-2 md:px-4 lg:px-8 py-3 md:py-4 lg:py-6 flex-wrap md:flex-nowrap">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeServiceIndex === index;
              const isRotating = rotatingIconIndex === index;
              
              // Packages (index 0) is a Link
              if (index === 0) {
                return (
                  <Link
                    key={index}
                    href={service.link}
                    className="flex items-center gap-1.5 md:gap-2 lg:gap-3 text-white hover:opacity-80 transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-[var(--brand-red)] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg flex-shrink-0">
                      <Icon className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white stroke-2" />
                    </div>
                    <span className="text-[10px] md:text-xs lg:text-sm xl:text-base font-medium whitespace-nowrap">
                      {service.name}
                    </span>
                  </Link>
                );
              }
              
              // Other services are buttons
              return (
                <button
                  key={index}
                  onClick={() => handleServiceClick(index)}
                  className="flex items-center gap-1.5 md:gap-2 lg:gap-3 text-white hover:opacity-80 transition-all duration-200 group bg-transparent border-none outline-none cursor-pointer"
                >
                  {isActive ? (
                    <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-[var(--brand-red)] flex items-center justify-center group-hover:scale-110 transition-all duration-200 shadow-lg flex-shrink-0">
                      <Icon 
                        className={cn(
                          "w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white stroke-2",
                          isRotating && "animate-rotateY"
                        )}
                      />
                    </div>
                  ) : (
                    <div className="flex-shrink-0">
                      <Icon 
                        className={cn(
                          "w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-7 text-white stroke-2",
                          isRotating && "animate-rotateY"
                        )}
                      />
                    </div>
                  )}
                  <span className="text-[10px] md:text-xs lg:text-sm xl:text-base font-medium whitespace-nowrap">
                    {service.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter Form */}
      {activeServiceIndex !== null && activeServiceIndex !== 0 && (
        <div 
          className=" absolute left-0 right-0 z-30 bg-white rounded-t-2xl shadow-2xl"
          style={{ 
            bottom: '0',
            animation: 'slideDown 0.5s ease-out forwards',
            transformOrigin: 'bottom',
          }}>
          <div className="p-4 md:p-6 lg:p-8">
            {/* Day Trips & Excursions Form */}
            {activeServiceIndex === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Destinations</label>
                  <Select value={destination} onValueChange={setDestination}>
                    <SelectTrigger className="w-full">
                      <MapPin className="w-4 h-4 text-[var(--brand-red)] mr-2" />
                      <SelectValue placeholder="Select Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="cairo">Cairo</SelectItem>
                      <SelectItem value="luxor">Luxor</SelectItem>
                      <SelectItem value="aswan">Aswan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-2 text-sm flex items-center gap-2 hover:bg-accent">
                        <Calendar className="w-4 h-4 text-[var(--brand-red)]" />
                        {date ? format(date, "dd/MM/yyyy") : "Select Date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Adults</label>
                  <div className="flex items-center gap-2 h-9 rounded-md border border-input bg-transparent px-3">
                    <User className="w-4 h-4 text-[var(--brand-red)]" />
                    <button
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="flex-1 text-center text-sm">{adults} Adults</span>
                    <button
                      onClick={() => setAdults(adults + 1)}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Child</label>
                  <div className="flex items-center gap-2 h-9 rounded-md border border-input bg-transparent px-3">
                    <User className="w-4 h-4 text-[var(--brand-red)]" />
                    <button
                      onClick={() => setChild(Math.max(0, child - 1))}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="flex-1 text-center text-sm">{child}</span>
                    <button
                      onClick={() => setChild(child + 1)}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <button className="md:col-span-4 lg:col-span-1 lg:col-start-4 h-12 bg-[var(--brand-red)] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[var(--brand-orange)] transition-colors">
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>
            )}

            {/* Transfers Form */}
            {activeServiceIndex === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Destinations</label>
                  <Select value={destination} onValueChange={setDestination}>
                    <SelectTrigger className="w-full">
                      <MapPin className="w-4 h-4 text-[var(--brand-red)] mr-2" />
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="cairo">Cairo</SelectItem>
                      <SelectItem value="luxor">Luxor</SelectItem>
                      <SelectItem value="aswan">Aswan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-2 text-sm flex items-center gap-2 hover:bg-accent">
                        <Calendar className="w-4 h-4 text-[var(--brand-red)]" />
                        {date ? format(date, "dd/MM/yyyy") : "Select Date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Participant</label>
                  <div className="flex items-center gap-2 h-9 rounded-md border border-input bg-transparent px-3">
                    <User className="w-4 h-4 text-[var(--brand-red)]" />
                    <button
                      onClick={() => setParticipant(Math.max(1, participant - 1))}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="flex-1 text-center text-sm">{participant}</span>
                    <button
                      onClick={() => setParticipant(participant + 1)}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <button className="md:col-span-3 h-12 bg-[var(--brand-red)] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[var(--brand-orange)] transition-colors">
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>
            )}

            {/* Hotels Form */}
            {activeServiceIndex === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Destinations</label>
                  <Select value={destination} onValueChange={setDestination}>
                    <SelectTrigger className="w-full">
                      <MapPin className="w-4 h-4 text-[var(--brand-red)] mr-2" />
                      <SelectValue placeholder="Select Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="cairo">Cairo</SelectItem>
                      <SelectItem value="luxor">Luxor</SelectItem>
                      <SelectItem value="aswan">Aswan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Start Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-2 text-sm flex items-center gap-2 hover:bg-accent">
                        <Calendar className="w-4 h-4 text-[var(--brand-red)]" />
                        {startDate ? format(startDate, "dd/MM/yyyy") : "Select Date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">End Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-2 text-sm flex items-center gap-2 hover:bg-accent">
                        <Calendar className="w-4 h-4 text-[var(--brand-red)]" />
                        {endDate ? format(endDate, "dd/MM/yyyy") : "Select Date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Rooms</label>
                  <div className="flex items-center gap-2 h-9 rounded-md border border-input bg-transparent px-3">
                    <Home className="w-4 h-4 text-[var(--brand-red)]" />
                    <button
                      onClick={() => setRooms(Math.max(1, rooms - 1))}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="flex-1 text-center text-sm">{rooms}</span>
                    <button
                      onClick={() => setRooms(rooms + 1)}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <span className="text-xs text-gray-500">+{guests}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Nationality</label>
                  <Select value={nationality} onValueChange={setNationality}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="egyptian">Egyptian</SelectItem>
                      <SelectItem value="american">American</SelectItem>
                      <SelectItem value="british">British</SelectItem>
                      <SelectItem value="french">French</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <button className="md:col-span-5 h-12 bg-[var(--brand-red)] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[var(--brand-orange)] transition-colors">
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>
            )}

            {/* Nile Cruises Form */}
            {activeServiceIndex === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Destinations</label>
                  <Select value={destination} onValueChange={setDestination}>
                    <SelectTrigger className="w-full">
                      <MapPin className="w-4 h-4 text-[var(--brand-red)] mr-2" />
                      <SelectValue placeholder="Select Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="cairo">Cairo</SelectItem>
                      <SelectItem value="luxor">Luxor</SelectItem>
                      <SelectItem value="aswan">Aswan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-2 text-sm flex items-center gap-2 hover:bg-accent">
                        <Calendar className="w-4 h-4 text-[var(--brand-red)]" />
                        {date ? format(date, "dd/MM/yyyy") : "Select Date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Adults</label>
                  <div className="flex items-center gap-2 h-9 rounded-md border border-input bg-transparent px-3">
                    <User className="w-4 h-4 text-[var(--brand-red)]" />
                    <button
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="flex-1 text-center text-sm">{adults} Adults</span>
                    <button
                      onClick={() => setAdults(adults + 1)}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Child</label>
                  <div className="flex items-center gap-2 h-9 rounded-md border border-input bg-transparent px-3">
                    <User className="w-4 h-4 text-[var(--brand-red)]" />
                    <button
                      onClick={() => setChild(Math.max(0, child - 1))}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="flex-1 text-center text-sm">{child}</span>
                    <button
                      onClick={() => setChild(child + 1)}
                      className="p-1 hover:bg-accent rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <button className="md:col-span-4 lg:col-span-1 lg:col-start-4 h-12 bg-[var(--brand-red)] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[var(--brand-orange)] transition-colors">
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
