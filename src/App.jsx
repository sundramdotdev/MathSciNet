import React from 'react';
import Navbar from './components/Navbar';
import SuccessMarquee from './components/SuccessMarquee';
import Hero from './components/Hero';
import CourseGrid from './components/CourseGrid';
import StudentRoadmap from './components/StudentRoadmap';
import YouTubeShowcase from './components/YouTubeShowcase';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen font-sans selection:bg-math-teal selection:text-white">
        <SuccessMarquee />
        <Navbar />
        <main>
          <Hero />
          <CourseGrid />
          <StudentRoadmap />
          <YouTubeShowcase />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
