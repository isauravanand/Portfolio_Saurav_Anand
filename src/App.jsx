import { useState } from 'react'

import './App.css'
import { BackgroundBeamsWithCollision } from './components/ui/background-beams-with-collision'
import Navbar from './components/navbar';
import HeroSection from './components/herosection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/projectSection';
import ServicesSection from './components/ServicesSection';


function App() {
  return (
    <>
      <BackgroundBeamsWithCollision />

      <main className="relative z-10">
        <Navbar/>
        <HeroSection/>
        <AboutSection/>
        <SkillsSection/>
        <ExperienceSection/>
        <ProjectsSection/>
        <ServicesSection/>
      </main>
    </>
  );
}

export default App
