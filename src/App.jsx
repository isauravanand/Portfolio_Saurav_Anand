import { useState } from 'react'

import './App.css'
import { BackgroundBeamsWithCollision } from './components/ui/background-beams-with-collision'
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';


function App() {
  return (
    <>
      <BackgroundBeamsWithCollision />

      <main className=" min-h-screen w-full overflow-x-hidden relative">
        <Navbar/>
        <HeroSection/>
        <AboutSection/>
        <SkillsSection/>
        <ExperienceSection/>
        <ProjectsSection/>
        <ServicesSection/>
        <ContactSection/>
        <Footer/>
      </main>
    </>
  );
}

export default App
