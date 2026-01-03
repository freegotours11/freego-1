"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Plane,
  Globe,
  Mic,
  Handshake,
  Check,
  Phone,
  Users,
  Briefcase,
  Award,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    title: "Global & Local Expertise",
    description:
      "Over a decade of serving diplomats, NGOs, and discerning travelers.",
    icon: Globe,
  },
  {
    title: "End-to-End Services",
    description:
      "From flight bookings to exhibition management—we handle every detail.",
    icon: Briefcase,
  },
  {
    title: "Trusted Partnerships",
    description:
      "Preferred by international institutions for reliability and discretion.",
    icon: Handshake,
  },
  {
    title: "Tailored Experiences",
    description:
      "Personalized itineraries for individuals, groups, and corporate delegations.",
    icon: Users,
  },
];

const services = [
  {
    title: "Travel Management",
    description: "Flight tickets, hotel bookings, and seamless internal transfers.",
    icon: Plane,
  },
  {
    title: "Tours & Excursions",
    description:
      "Customized local and international tours with expert guides.",
    icon: Globe,
  },
  {
    title: "Event & Exhibition Management",
    description:
      "Full-scale logistics for conferences, trade shows, and VIP events.",
    icon: Mic,
  },
  {
    title: "Corporate Travel Solutions",
    description:
      "Dedicated support for NGOs, embassies, and multinational teams.",
    icon: Briefcase,
  },
];

export function AboutUs() {
  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            ABOUT US
          </span>
          <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
            Welcome to FreeGo Travel Agency
          </h2>
          <p className="text-lg font-medium text-foreground max-w-3xl">
            Your Trusted Partner in Seamless Travel & Event Solutions
          </p>
        </div>

        {/* Main Introduction */}
        <div className="mb-16">
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-4xl">
            Since 2014, <strong>FreeGo Travel Agency</strong> has been
            delivering exceptional travel experiences for international and local
            clients, including esteemed organizations like <strong>UNIDO</strong>
            , multiple <strong>embassies in Egypt</strong>, and foundations such
            as <strong>Drosos</strong> and <strong>Enroot</strong>. Whether
            you're planning a corporate excursion, a cultural tour, or a
            large-scale event, we combine expertise with passion to ensure every
            journey is unforgettable.
          </p>
        </div>

        {/* Why Choose FreeGo Section */}
        <div className="mb-16">
          <div className="flex flex-col gap-4 mb-8">
            <h3 className="text-2xl font-semibold md:text-3xl flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Why Choose FreeGo?
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card
                  key={index}
                  className="transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                >
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <Check className="h-5 w-5 text-green-600" />
                        {benefit.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Our Services Section */}
        <div className="mb-16">
          <div className="flex flex-col gap-4 mb-8">
            <h3 className="text-2xl font-semibold md:text-3xl flex items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              Our Services
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="transition-all duration-300 hover:shadow-lg hover:scale-[1.02] h-full flex flex-col"
                >
                  <CardHeader>
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <CardDescription className="text-sm">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Partner with Confidence Section */}
        <div className="mb-12">
          <Card className="bg-[var(--brand-cream)] border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl mb-4">
                Partner with Confidence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                FreeGo is proud to be the travel partner of choice for
                high-profile clients who demand precision, creativity, and
                flawless execution. Let's turn your travel vision into reality.
              </p>
              <Button
                size="lg"
                className="gap-2"
                asChild
              >
                <a
                  href="tel:+201066109968"
                  className="inline-flex items-center"
                >
                  <Phone className="h-5 w-5" />
                  Contact us today
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

