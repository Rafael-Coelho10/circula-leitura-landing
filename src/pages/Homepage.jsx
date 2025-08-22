import React from "react";
import HeroSection from "../components/homepage/HeroSection";
import ProjectSection from "../components/homepage/ProjectSection";
import ActivitiesSection from "../components/homepage/ActivitiesSection";
import GallerySection from "../components/homepage/GallerySection";
import TeamSection from "../components/homepage/TeamSection";
import ScheduleSection from "../components/homepage/ScheduleSection";
import ContactSection from "../components/homepage/ContactSection";
import Footer from "../components/homepage/Footer";

export default function Homepage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <ProjectSection />
      <ActivitiesSection />
      <GallerySection />
      <TeamSection />
      <ScheduleSection />
      <ContactSection />
      <Footer />
    </div>
  );
}