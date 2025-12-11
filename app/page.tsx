"use client";

import Image from "next/image";
import {
  Phone,
  Star,
  Shield,
  Award,
  Sparkles,
  CheckCircle2,
  PawPrint,
  Building2,
  Sofa,
  ArrowRight,
  Clock,
  BadgeCheck,
  Droplets,
  Zap,
  Heart,
  Calendar,
  Truck,
  SprayCan,
  ThumbsUp,
  Users,
  MapPin,
  MessageCircle
} from "lucide-react";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { Accordion } from "./components/Accordion";
import { TestimonialCarousel } from "./components/TestimonialCarousel";

export default function Home() {
  const phoneNumber = "(386) 555-0199";
  const telLink = "tel:+13865550199";

  const testimonials = [
    {
      name: "Sarah M.",
      location: "Ormond Beach, FL",
      text: "I was amazed at how clean my carpets looked! The team was professional, on time, and the results were incredible. My living room carpet looks brand new. Highly recommend!",
      rating: 5,
    },
    {
      name: "Mike & Jennifer T.",
      location: "Daytona Beach, FL",
      text: "We have two dogs and were embarrassed about the smell. Ormond Steam & Clean completely eliminated the odor. Our house smells fresh again, and they were so careful with our furniture.",
      rating: 5,
    },
    {
      name: "Robert K.",
      location: "Port Orange, FL",
      text: "As a property manager, I need reliable contractors. These guys are my go-to for carpet cleaning. Fast, efficient, and the tenants always rave about the results.",
      rating: 5,
    },
  ];

  const faqItems = [
    {
      question: "How long does carpet cleaning take to dry?",
      answer: "With our professional steam cleaning method, carpets typically dry within 2-4 hours. We use powerful extraction equipment that removes most moisture, and proper ventilation can speed up the process. We recommend opening windows and running fans for fastest results.",
    },
    {
      question: "Do you offer same-day carpet cleaning service?",
      answer: "Yes! We offer same-day service for most appointments when you call before noon. We understand that sometimes you need your carpets cleaned quickly — whether it's for an unexpected guest or a last-minute showing. We're here to help!",
    },
    {
      question: "Is your carpet cleaning safe for pets and children?",
      answer: "Absolutely. We use eco-friendly, non-toxic cleaning solutions that are completely safe for pets and children. Your family can return to the cleaned areas as soon as the carpet is dry. We're pet owners ourselves and treat every home like our own.",
    },
    {
      question: "What areas do you serve?",
      answer: "We proudly serve Ormond Beach, Daytona Beach, Port Orange, Palm Coast, and all surrounding areas in Volusia County, Florida. If you're unsure if we service your area, give us a call — we're always happy to help!",
    },
    {
      question: "What is your satisfaction guarantee?",
      answer: "We offer a 100% satisfaction guarantee because we're confident in our work. If you're not completely happy with our cleaning results, we'll re-clean the area for free. If you're still not satisfied, we'll refund your money. No questions asked.",
    },
  ];

  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#00A4CC] to-[#0089aa] flex items-center justify-center">
                <Droplets className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg md:text-xl font-bold text-gray-900">Ormond Steam & Clean</h1>
                <p className="text-xs text-gray-500 -mt-1">Ormond Beach, FL</p>
              </div>
            </div>

            <a
              href={telLink}
              className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#00A4CC] to-[#0089aa] text-white px-6 py-3 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-[#00A4CC]/30 hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              {phoneNumber}
            </a>
          </div>
        </div>
      </nav>

      <main className="overflow-hidden">
        {/* ========== HERO SECTION ========== */}
        <section className="relative min-h-screen hero-gradient pt-24 md:pt-32 pb-20 flex items-center">
          <div className="water-bubble w-20 h-20 top-32 left-10 opacity-40" style={{ animationDelay: '0s' }} />
          <div className="water-bubble w-32 h-32 top-48 right-20 opacity-30" style={{ animationDelay: '2s' }} />
          <div className="water-bubble w-16 h-16 bottom-40 left-1/4 opacity-50" style={{ animationDelay: '4s' }} />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="text-center lg:text-left animate-fade-in-up">
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-[#00A4CC]/20 rounded-full px-4 py-2 mb-6 shadow-sm">
                  <Shield className="w-4 h-4 text-[#00A4CC]" />
                  <span className="text-sm font-medium text-gray-700">Satisfaction Guaranteed</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                  <span className="text-gray-900">The Deepest Clean in</span>
                  <br />
                  <span className="gradient-text">Volusia County</span>
                  <br />
                  <span className="text-gray-900">— Or It&apos;s </span>
                  <span className="text-[#00A4CC] underline decoration-4 decoration-[#00A4CC]/30 underline-offset-4">Free</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                  Removing stains, odors, and allergens from Ormond homes since 2024.
                  <span className="font-semibold text-gray-800"> Your carpets will look and feel brand new.</span>
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href={telLink}
                    className="cta-button inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#00A4CC] to-[#0089aa] text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-[#00A4CC]/30 animate-pulse-glow"
                  >
                    <Phone className="w-6 h-6" />
                    Get An Instant Quote
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                      {phoneNumber}
                    </span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-6 mt-10 justify-center lg:justify-start">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-gray-800">5.0 Rating</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="font-semibold text-gray-800">Licensed & Insured</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#00A4CC]" />
                    <span className="font-semibold text-gray-800">Same Day Service</span>
                  </div>
                </div>
              </div>

              <div className="relative hidden lg:block animate-scale-in group">
                <div className="relative w-full aspect-square max-w-lg mx-auto">
                  <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl rotate-3 transition-transform group-hover:rotate-0 duration-500">
                    <Image
                      src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80"
                      alt="Pristine living room with clean carpet"
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>

                  <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white p-2 shadow-xl animate-float">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-[#00A4CC] to-[#0089aa] flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  <div className="absolute bottom-8 -left-8 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex items-center gap-3 animate-float" style={{ animationDelay: '1s' }}>
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <BadgeCheck className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">100% Guaranteed</p>
                      <p className="text-xs text-gray-500">Risk-free service</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== STATS SECTION ========== */}
        <section className="py-12 md:py-16 bg-gradient-to-r from-[#00A4CC] to-[#0089aa] relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="stat-card text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  <AnimatedCounter end={500} suffix="+" />
                </div>
                <p className="text-white/80 font-medium">Happy Customers</p>
              </div>

              <div className="stat-card text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  <AnimatedCounter end={15000} suffix="+" />
                </div>
                <p className="text-white/80 font-medium">Sq Ft Cleaned Monthly</p>
              </div>

              <div className="stat-card text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  <AnimatedCounter end={5} suffix=".0" />
                </div>
                <p className="text-white/80 font-medium">Star Average Rating</p>
              </div>

              <div className="stat-card text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  <AnimatedCounter end={2} suffix="hr" />
                </div>
                <p className="text-white/80 font-medium">Average Response Time</p>
              </div>
            </div>
          </div>
        </section>

        {/* ========== SOCIAL PROOF SECTION ========== */}
        <section className="py-16 md:py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Trusted by Local Businesses & Homeowners
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We&apos;re proud to be the preferred carpet cleaning partner for top cleaning services in Volusia County.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border border-gray-200 hover:border-[#00A4CC]/30 transition-all hover:shadow-lg group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#00A4CC] uppercase tracking-wide">Preferred Partner</p>
                    <h3 className="text-xl font-bold text-gray-900">Dazzle Divas Cleaning</h3>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  &quot;We exclusively recommend Ormond Steam & Clean to all our residential clients. Their quality is unmatched.&quot;
                </p>
                <div className="flex items-center gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-8 border border-yellow-200 hover:border-yellow-300 transition-all hover:shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg">
                    <Star className="w-8 h-8 text-white fill-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-amber-600 uppercase tracking-wide">Customer Rated</p>
                    <h3 className="text-xl font-bold text-gray-900">5-Star Service</h3>
                  </div>
                </div>
                <p className="text-gray-600">
                  Every single customer has rated us 5 stars. We don&apos;t just clean carpets — we exceed expectations.
                </p>
                <div className="flex items-center gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 hover:border-green-300 transition-all hover:shadow-lg md:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-green-600 uppercase tracking-wide">100% Guarantee</p>
                    <h3 className="text-xl font-bold text-gray-900">Risk-Free Service</h3>
                  </div>
                </div>
                <p className="text-gray-600">
                  If you&apos;re not completely satisfied with the results, we&apos;ll re-clean it for free — or refund your money.
                </p>
                <div className="flex items-center gap-2 mt-4">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="font-medium text-green-700">Your satisfaction is guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== OUR PROCESS SECTION ========== */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#00A4CC]/10 rounded-full px-4 py-2 mb-6">
                <Zap className="w-4 h-4 text-[#00A4CC]" />
                <span className="text-sm font-semibold text-[#00A4CC]">Simple & Easy</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Our 4-Step Deep Clean Process
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From booking to beautiful carpets — we make it effortless for you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Calendar, step: "01", title: "Book Your Appointment", desc: "Call or text us anytime. We offer same-day scheduling for your convenience." },
                { icon: Truck, step: "02", title: "We Arrive On Time", desc: "Our uniformed technicians arrive at your door, ready with professional equipment." },
                { icon: SprayCan, step: "03", title: "Deep Steam Clean", desc: "We use hot water extraction to remove dirt, stains, and allergens from deep within." },
                { icon: ThumbsUp, step: "04", title: "Enjoy Fresh Carpets", desc: "Walk on fresh, clean carpets in just 2-4 hours. It's that simple!" },
              ].map((item, index) => (
                <div key={index} className="process-step relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center group">
                  {/* Step number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#00A4CC] to-[#0089aa] flex items-center justify-center text-white font-bold shadow-lg">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#00A4CC]/10 to-[#00A4CC]/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon className="w-8 h-8 text-[#00A4CC]" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>

                  {/* Connector line */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-[#00A4CC]/30" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SERVICES SECTION ========== */}
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-72 h-72 bg-[#00A4CC]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00A4CC]/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#00A4CC]/10 rounded-full px-4 py-2 mb-6">
                <Zap className="w-4 h-4 text-[#00A4CC]" />
                <span className="text-sm font-semibold text-[#00A4CC]">Premium Services</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                The Complete Deep Clean Stack
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Every service uses our professional-grade steam cleaning technology for a deeper,
                healthier clean that lasts.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Pet Odor Elimination */}
              <div className="service-card group bg-white rounded-[2rem] shadow-xl border border-gray-100 relative overflow-hidden flex flex-col">
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <Image
                    src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80"
                    alt="Dog on clean carpet"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-6 z-20">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg">
                      <PawPrint className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-6 flex-1 flex flex-col">
                  <div className="inline-flex self-start items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    <Award className="w-4 h-4" />
                    HIGH VALUE
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Pet Odor Elimination</h3>
                  <p className="text-gray-600 mb-6 flex-1">
                    Our enzyme-based treatment penetrates deep to completely
                    neutralize pet urine, not just mask it.
                  </p>

                  <ul className="space-y-3 mt-auto">
                    {["Enzyme deep treatment", "Odor neutralization", "Stain removal included", "Family & pet safe"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* High-Traffic Restoration */}
              <div className="service-card group bg-white rounded-[2rem] shadow-xl border border-gray-100 relative overflow-hidden flex flex-col md:-translate-y-4">
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#00A4CC] to-[#0089aa] text-white px-3 py-1 rounded-full text-xs font-bold z-20 shadow-lg">
                  MOST POPULAR
                </div>

                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
                    alt="Modern clean office hallway"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-6 z-20">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00A4CC] to-[#0089aa] flex items-center justify-center shadow-lg">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-6 flex-1 flex flex-col">
                  <div className="inline-flex self-start items-center gap-1 bg-blue-100 text-[#00A4CC] px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    <Building2 className="w-4 h-4" />
                    COMMERCIAL FOCUS
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">High-Traffic Restoration</h3>
                  <p className="text-gray-600 mb-6 flex-1">
                    Offices, lobbies, hallways — we restore heavily-used carpets to like-new condition.
                  </p>

                  <ul className="space-y-3 mt-auto">
                    {["Deep fiber restoration", "Traffic lane revival", "Commercial scheduling", "Volume discounts"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Upholstery Revival */}
              <div className="service-card group bg-white rounded-[2rem] shadow-xl border border-gray-100 relative overflow-hidden flex flex-col">
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <Image
                    src="https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&q=80"
                    alt="Clean modern upholstery"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-6 z-20">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg">
                      <Sofa className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-6 flex-1 flex flex-col">
                  <div className="inline-flex self-start items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    <Heart className="w-4 h-4" />
                    HOME FAVORITE
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Upholstery Revival</h3>
                  <p className="text-gray-600 mb-6 flex-1">
                    Sofas, chairs, and cushions get the same professional steam treatment.
                  </p>

                  <ul className="space-y-3 mt-auto">
                    {["Fabric safe cleaning", "Color brightening", "Allergen removal", "Quick dry time"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== BEFORE/AFTER SECTION ========== */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-green-100 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-green-600" />
                <span className="text-sm font-semibold text-green-600">See The Difference</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Dramatic Transformations
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Drag the slider to see the incredible before and after results of our deep steam cleaning.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <BeforeAfterSlider
                beforeImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80"
                afterImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80"
                beforeAlt="Carpet before cleaning"
                afterAlt="Carpet after professional steam cleaning"
                className="shadow-2xl"
              />
              <p className="text-center text-sm text-gray-500 mt-4">
                * Actual results may vary. Images shown represent typical cleaning outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* ========== TESTIMONIALS SECTION ========== */}
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A4CC]/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-yellow-100 rounded-full px-4 py-2 mb-6">
                <MessageCircle className="w-4 h-4 text-yellow-600" />
                <span className="text-sm font-semibold text-yellow-600">Customer Love</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                What Our Customers Say
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Don&apos;t just take our word for it — hear from real customers in Volusia County.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <TestimonialCarousel testimonials={testimonials} />
            </div>
          </div>
        </section>

        {/* ========== THE OFFER SECTION ========== */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-[#00A4CC]/5 to-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
                <div className="grid lg:grid-cols-2">
                  <div className="p-8 md:p-12 lg:p-16 order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
                      <Zap className="w-4 h-4" />
                      LIMITED TIME OFFER
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                      New Customer Special
                    </h2>

                    <div className="flex items-end gap-3 mb-6">
                      <span className="text-6xl md:text-7xl font-black text-[#00A4CC]">$149</span>
                      <div className="pb-2">
                        <span className="text-gray-400 line-through text-2xl">$299</span>
                        <p className="text-green-600 font-semibold">Save $150!</p>
                      </div>
                    </div>

                    <p className="text-xl text-gray-600 mb-8">
                      Get <span className="font-bold text-gray-900">3 Rooms Professionally Steam Cleaned</span> at
                      an incredible introductory price. No hidden fees. No surprises.
                    </p>

                    <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                      <h4 className="font-bold text-gray-900 mb-4">What&apos;s Included:</h4>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {[
                          "Professional steam cleaning",
                          "Pre-treatment of stains",
                          "Deodorizing treatment",
                          "Fast 2-4 hour dry time",
                          "Furniture moving (light items)",
                          "100% satisfaction guarantee"
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-700">
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={telLink}
                      className="cta-button w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#00A4CC] to-[#0089aa] text-white px-8 py-5 rounded-full text-xl font-bold shadow-xl shadow-[#00A4CC]/30 hover:shadow-2xl hover:shadow-[#00A4CC]/40"
                    >
                      <Phone className="w-6 h-6" />
                      Claim This Offer Now
                      <ArrowRight className="w-5 h-5" />
                    </a>

                    <p className="mt-4 text-gray-500 text-sm">
                      * Up to 200 sq ft per room. Additional rooms available at $49 each.
                    </p>
                  </div>

                  <div className="relative min-h-[400px] lg:min-h-full order-1 lg:order-2">
                    <Image
                      src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80"
                      alt="Pristine interior space"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00A4CC]/80 to-[#0089aa]/80 backdrop-blur-[2px]" />

                    <div className="absolute top-8 left-8 w-24 h-24 border-4 border-white/20 rounded-full" />
                    <div className="absolute bottom-8 right-8 w-32 h-32 border-4 border-white/20 rounded-full" />

                    <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                      <div className="relative z-10">
                        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center animate-float">
                          <Sparkles className="w-16 h-16 text-white" />
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">3 Rooms</h3>
                        <p className="text-xl text-white/90 mb-6">Professionally Cleaned</p>
                        <div className="inline-flex items-center gap-2 bg-white text-[#00A4CC] rounded-full px-6 py-3 shadow-xl">
                          <Clock className="w-5 h-5" />
                          <span className="font-bold">Book Today, Clean Tomorrow</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== FAQ SECTION ========== */}
        <section className="py-16 md:py-24 bg-white relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-[#00A4CC]/10 rounded-full px-4 py-2 mb-6">
                <MessageCircle className="w-4 h-4 text-[#00A4CC]" />
                <span className="text-sm font-semibold text-[#00A4CC]">Got Questions?</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Everything you need to know about our carpet cleaning services.
              </p>
            </div>

            <Accordion items={faqItems} />

            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-4">Still have questions?</p>
              <a
                href={telLink}
                className="inline-flex items-center gap-2 text-[#00A4CC] font-semibold hover:underline"
              >
                <Phone className="w-5 h-5" />
                Call us at {phoneNumber}
              </a>
            </div>
          </div>
        </section>

        {/* ========== SERVICE AREA SECTION ========== */}
        <section className="py-16 md:py-20 bg-gray-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#00A4CC]/10 rounded-full px-4 py-2 mb-6">
                  <MapPin className="w-4 h-4 text-[#00A4CC]" />
                  <span className="text-sm font-semibold text-[#00A4CC]">Service Area</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Proudly Serving Volusia County
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  We provide professional carpet cleaning services throughout Ormond Beach and the surrounding areas.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {["Ormond Beach", "Daytona Beach", "Port Orange", "Palm Coast", "Holly Hill", "South Daytona"].map((city, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="font-medium text-gray-700">{city}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-[#00A4CC]/10 to-[#00A4CC]/5 flex items-center justify-center border-2 border-dashed border-[#00A4CC]/30">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-[#00A4CC] mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-700">Interactive Map Coming Soon</p>
                  <p className="text-gray-500 mt-2">Serving all of Volusia County, FL</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== FOOTER ========== */}
        <footer className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00A4CC] to-[#0089aa] flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Ormond Steam & Clean</h3>
                    <p className="text-gray-400 text-sm">Professional Carpet Cleaning</p>
                  </div>
                </div>
                <p className="text-gray-400 mb-6 max-w-md">
                  The deepest clean in Volusia County — or it&apos;s free. Serving Ormond Beach and
                  surrounding areas with professional carpet, upholstery, and commercial cleaning services.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <span className="text-gray-300">5.0 Customer Rating</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-4">Services</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Carpet Cleaning</li>
                  <li>Pet Odor Removal</li>
                  <li>Upholstery Cleaning</li>
                  <li>Commercial Cleaning</li>
                  <li>Stain Treatment</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-4">Contact Us</h4>
                <ul className="space-y-3 text-gray-400">
                  <li>
                    <a href={telLink} className="flex items-center gap-2 hover:text-[#00A4CC] transition-colors">
                      <Phone className="w-5 h-5" />
                      {phoneNumber}
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Mon-Sat: 8AM - 6PM
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Ormond Beach, FL 32174
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} Ormond Steam & Clean. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-gray-500 text-sm">
                <span>Licensed & Insured</span>
                <span className="w-1 h-1 rounded-full bg-gray-600" />
                <span>Locally Owned</span>
                <span className="w-1 h-1 rounded-full bg-gray-600" />
                <span>Ormond Beach, FL</span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* ========== STICKY MOBILE PHONE BAR ========== */}
      <div className="sticky-phone md:hidden">
        <a
          href={telLink}
          className="flex items-center justify-center gap-3 text-white font-bold text-lg"
        >
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
            <Phone className="w-5 h-5" />
          </div>
          <span>Call Now: {phoneNumber}</span>
        </a>
      </div>
    </>
  );
}
