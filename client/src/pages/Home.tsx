/*
 * DESIGN: Dark Luxury Barber — Home Page
 * All sections assembled in order:
 * Navbar → Hero → Booking → Services → Gallery → Pricing → Contact → Reviews → Footer
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BookingSection from "@/components/BookingSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Navbar />
      <HeroSection />
      <BookingSection />
      <ServicesSection />
      <GallerySection />
      <PricingSection />
      <ContactSection />
      <ReviewsSection />
      <Footer />
    </div>
  );
}
