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
  Heart
} from "lucide-react";

export default function Home() {
  const phoneNumber = "(386) 555-0199";
  const telLink = "tel:+13865550199";

  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#00A4CC] to-[#0089aa] flex items-center justify-center">
                <Droplets className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg md:text-xl font-bold text-gray-900">Ormond Steam & Clean</h1>
                <p className="text-xs text-gray-500 -mt-1">Ormond Beach, FL</p>
              </div>
            </div>

            {/* Desktop CTA */}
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
          {/* Decorative bubbles */}
          <div className="water-bubble w-20 h-20 top-32 left-10 opacity-40" style={{ animationDelay: '0s' }} />
          <div className="water-bubble w-32 h-32 top-48 right-20 opacity-30" style={{ animationDelay: '2s' }} />
          <div className="water-bubble w-16 h-16 bottom-40 left-1/4 opacity-50" style={{ animationDelay: '4s' }} />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Content */}
              <div className="text-center lg:text-left animate-fade-in-up">
                {/* Trust indicator */}
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-[#00A4CC]/20 rounded-full px-4 py-2 mb-6 shadow-sm">
                  <Shield className="w-4 h-4 text-[#00A4CC]" />
                  <span className="text-sm font-medium text-gray-700">Satisfaction Guaranteed</span>
                </div>

                {/* Headline */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                  <span className="text-gray-900">The Deepest Clean in</span>
                  <br />
                  <span className="gradient-text">Volusia County</span>
                  <br />
                  <span className="text-gray-900">— Or It&apos;s </span>
                  <span className="text-[#00A4CC] underline decoration-4 decoration-[#00A4CC]/30 underline-offset-4">Free</span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                  Removing stains, odors, and allergens from Ormond homes since 2024.
                  <span className="font-semibold text-gray-800"> Your carpets will look and feel brand new.</span>
                </p>

                {/* CTA Button */}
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

                {/* Quick stats */}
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

              {/* Right: Hero Image */}
              <div className="relative hidden lg:block animate-scale-in group">
                <div className="relative w-full aspect-square max-w-lg mx-auto">
                  {/* Image container */}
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

                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white p-2 shadow-xl animate-float">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-[#00A4CC] to-[#0089aa] flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  {/* Floating badge */}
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

        {/* ========== SOCIAL PROOF SECTION ========== */}
        <section className="py-16 md:py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Trusted by Local Businesses & Homeowners
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We&apos;re proud to be the preferred carpet cleaning partner for top cleaning services in Volusia County.
              </p>
            </div>

            {/* Trust badges */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {/* Partner Badge */}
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

              {/* 5-Star Rating Badge */}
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

              {/* Guarantee Badge */}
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

        {/* ========== THE STACK - SERVICES SECTION ========== */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-[#00A4CC]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00A4CC]/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section header */}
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

            {/* Services Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {/* Service 1: Pet Odor Elimination */}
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
                    neutralize pet urine, not just mask it. Even old stains don&apos;t stand a chance.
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

              {/* Service 2: High-Traffic Restoration */}
              <div className="service-card group bg-white rounded-[2rem] shadow-xl border border-gray-100 relative overflow-hidden flex flex-col md:-translate-y-4">
                {/* Popular badge */}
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
                    Perfect for property managers and business owners.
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

              {/* Service 3: Upholstery Revival */}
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
                    Extend the life of your furniture and keep your home looking fresh.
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

        {/* ========== THE OFFER SECTION ========== */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-[#00A4CC]/5 to-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              {/* Offer Card */}
              <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
                <div className="grid lg:grid-cols-2">
                  {/* Left: Offer Details */}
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

                    {/* What's Included */}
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

                    {/* CTA */}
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

                  {/* Right: Visual */}
                  <div className="relative min-h-[400px] lg:min-h-full order-1 lg:order-2">
                    <Image
                      src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80"
                      alt="Pristine interior space"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00A4CC]/80 to-[#0089aa]/80 backdrop-blur-[2px]" />

                    {/* Decorative circles */}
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

        {/* ========== FOOTER ========== */}
        <footer className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {/* Brand */}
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

              {/* Quick Links */}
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

              {/* Contact */}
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
                  <li className="pt-2">
                    <span className="text-white font-semibold">Service Area:</span>
                    <br />
                    Ormond Beach, Daytona Beach,
                    <br />
                    Port Orange, Palm Coast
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
