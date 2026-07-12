'use client'

import FadeIn from '@/components/FadeIn'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  }

  const projects = [
    {
      type: "FOUNDER & CEO / ONGOING",
      title: "LeadsClosr",
      desc: "An AI-powered Client Acquisition Platform. It helps businesses find qualified prospects, automate outreach & follow-ups, and book more meetings with less manual work. Built with 'Deal Memory' and an AI positioning coach. (Much more under the hood)",
      roles: "Founder, CEO",
      impact: "Leading the vision and execution for scale.",
      link: "https://leadsclosr.com"
    },
    {
      type: "STUDIO / STRATEGY / ONGOING",
      title: "Loopsocial",
      desc: "An AI-driven content and management agency. We handle the entire content backend for creators and business owners—delivering a real system, real output, and real results so your personal brand grows every single day.",
      roles: "Ad Creative Expert",
      impact: "Built the operating system from brief to delivery.",
      link: "https://loopsocial-portfolio.vercel.app"
    }
  ];

  return (
    <main className="min-h-screen bg-transparent overflow-hidden relative selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-700">
      
      {/* Complex Background with Rays and Shadows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#dcdcdc] dark:bg-[#0a0a0a] transition-colors duration-700 text-[#111]">
        {/* Noise Texture for premium grain */}
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.15] mix-blend-multiply dark:mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
        
        {/* Deep Ambient Shadow (creates contrast for the light) */}
        <div className="absolute top-[10%] right-[-10%] w-[80%] h-[80%] bg-black/10 dark:bg-white/5 blur-[140px] rounded-full mix-blend-multiply dark:mix-blend-normal transition-colors duration-700" />
        
        {/* Huge Primary Diagonal Light Ray */}
        <div className="absolute top-[-20%] left-[-20%] w-[150%] h-[50%] bg-gradient-to-br from-white via-white/80 to-transparent dark:from-white/10 dark:via-white/5 blur-[80px] transform -rotate-[25deg] transition-colors duration-700" />
        
        {/* Secondary Sharp Light Beam crossing the screen */}
        <div className="absolute top-[40%] right-[-30%] w-[120%] h-[30%] bg-gradient-to-l from-white/90 via-white/50 to-transparent dark:from-white/10 dark:via-transparent blur-[60px] transform -rotate-[40deg] transition-colors duration-700" />

        {/* Strong Bottom Glow */}
        <div className="absolute bottom-[-30%] left-[10%] w-[80%] h-[60%] bg-white/90 dark:bg-white/5 blur-[120px] rounded-full transition-colors duration-700" />
      </div>

      <div className="relative z-10 text-[#111111] dark:text-gray-100 transition-colors duration-700">
        {/* Navigation */}
        <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 max-w-7xl mx-auto right-0">
          <div className="font-bold text-2xl tracking-tighter text-black dark:text-white transition-colors">Parth Goel</div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500 dark:text-gray-400">
            <Link href="#about" className="hover:text-black dark:hover:text-white transition-colors">About</Link>
            <Link href="#skills" className="hover:text-black dark:hover:text-white transition-colors">Skills</Link>
            <Link href="#experience" className="hover:text-black dark:hover:text-white transition-colors">Experience</Link>
            <Link href="#contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-24 pb-20 text-center z-10">
          <FadeIn delay={0.1} direction="up">
            <div className="flex items-center gap-3 bg-white/40 dark:bg-white/5 backdrop-blur-xl px-5 py-2 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none mb-12 border border-white/60 dark:border-white/10 transition-colors duration-700">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gray-800 dark:text-gray-300">Open to work</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="up" className="max-w-7xl w-full flex flex-col md:flex-row items-center md:items-stretch justify-between gap-12 md:gap-8">
            {/* Left Side: Headings */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-[55%]">
              <h2 className="text-2xl md:text-3xl font-['Instrument_Serif'] italic text-gray-500 dark:text-gray-400 mb-8 flex items-center gap-2 transition-colors">Hi, I'm Parth <span className="text-3xl">👋</span></h2>
              
              <div className="flex flex-col gap-10 md:gap-14">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[65px] tracking-tight font-medium whitespace-normal leading-[1.15] text-gray-900 dark:text-white transition-colors">
                  Founder & CEO <span className="text-gray-500 dark:text-gray-400">at</span>{' '}
                  <Link href="https://leadsclosr.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors underline decoration-2 underline-offset-[10px]">
                    LeadsClosr
                  </Link>
                </h1>

                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[65px] tracking-tight font-medium whitespace-normal leading-[1.15] text-gray-900 dark:text-white transition-colors">
                  Ad Creative Expert <span className="text-gray-500 dark:text-gray-400">at</span>{' '}
                  <Link href="https://loopsocial-portfolio.vercel.app" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors underline decoration-2 underline-offset-[10px]">
                    Loopsocial
                  </Link>
                </h2>
              </div>
            </div>

            {/* Right Side: Image Box */}
            <div className="w-full sm:w-3/4 md:w-[45%] lg:w-[40%] flex justify-center md:justify-end mt-4 md:mt-0">
              <div className="w-full aspect-video md:aspect-[4/3] bg-black rounded-[2rem] md:rounded-[3rem] relative overflow-hidden shadow-[0_20px_50px_rgb(0,0,0,0.15)] group cursor-pointer border-[3px] border-white/80 dark:border-white/20 transition-all duration-500 hover:shadow-[0_30px_60px_rgb(0,0,0,0.2)] hover:-translate-y-2">
                 <Image 
                   src="/hero-pill-image.png" 
                   alt="Ad Creative Portfolio" 
                   fill 
                   sizes="(max-width: 768px) 100vw, 50vw"
                   className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                 />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4} direction="up" className="max-w-4xl lg:max-w-5xl mx-auto mt-12 md:mt-16">
            <p className="text-gray-600 dark:text-gray-400 text-base md:text-xl lg:text-2xl mb-12 font-light leading-relaxed px-4 transition-colors">
              I'm Parth, a student founder, athlete, and content creator based in Ludhiana, India. While studying and managing life, I'm building my two startup: Loopsocial, an AI-driven content agency, and LeadsClosr, an AI-powered client acquisition platform. This is just a start, learning while building and focusing on improvement not money. Let's figure out what's holding your growth back. Start fast. Stay lean enough long enough.
            </p>
          </FadeIn>

          <FadeIn delay={0.5} direction="up">
            <button className="bg-[#111] dark:bg-white dark:text-black text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-black dark:hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 flex items-center gap-3 shadow-[0_10px_40px_rgba(0,0,0,0.2)] dark:shadow-[0_10px_40px_rgba(255,255,255,0.1)] group">
              Work with me 
              <span className="text-lg font-light transition-transform group-hover:translate-x-1">→</span>
            </button>
          </FadeIn>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 px-6 max-w-6xl mx-auto z-10 relative">
          <FadeIn delay={0.1} direction="up">
            <h3 className="font-mono uppercase tracking-[0.2em] text-xs font-semibold text-gray-400 dark:text-gray-500 mb-8 border-b border-gray-300 dark:border-gray-800 pb-4 transition-colors">About me</h3>
          </FadeIn>
          
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16 items-start mt-8">
            <FadeIn delay={0.2} direction="up" className="flex flex-col gap-6">
              <p className="text-xl md:text-2xl font-light text-gray-800 dark:text-gray-300 leading-relaxed transition-colors">
                I’m Parth Goel, a founder and creative specialist building two startups: <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 dark:text-white text-2xl md:text-3xl transition-colors">LeadsClosr</span> and <span className="font-['Instrument_Serif'] italic font-normal text-gray-900 dark:text-white text-2xl md:text-3xl transition-colors">Loop Social</span>. My focus is on AI-driven systems and ad creative: taking a product or idea and turning it into a scalable acquisition engine or content that actually gets results, from concept through final execution.
              </p>
              <p className="text-xl md:text-2xl font-light text-gray-800 dark:text-gray-300 leading-relaxed transition-colors">
                I’m currently a student, which means I’ve learned to work efficiently — clear process, fast turnarounds, no wasted time between an idea and a finished deliverable, so that I can learn while building.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} direction="up">
              <div className="bg-white/40 dark:bg-white/5 backdrop-blur-2xl border border-white/60 dark:border-white/10 rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] dark:hover:bg-white/10 transition-all duration-500 flex flex-col gap-6">
                <h4 className="font-['Instrument_Serif'] italic text-2xl text-gray-900 dark:text-white transition-colors">Quick facts</h4>
                <div className="flex flex-col gap-5 text-sm font-medium">
                  <div className="flex justify-between items-start gap-4 border-b border-gray-200/50 dark:border-gray-800 pb-3 transition-colors"><span className="text-gray-400 dark:text-gray-500 tracking-wide uppercase text-[10px] mt-0.5">Based in</span><span className="text-gray-900 dark:text-gray-200 text-right">Punjab, India</span></div>
                  <div className="flex justify-between items-start gap-4 border-b border-gray-200/50 dark:border-gray-800 pb-3 transition-colors"><span className="text-gray-400 dark:text-gray-500 tracking-wide uppercase text-[10px] mt-0.5">Education</span><span className="text-gray-900 dark:text-gray-200 text-right">Currently in Class 12</span></div>
                  <div className="flex justify-between items-start gap-4 border-b border-gray-200/50 dark:border-gray-800 pb-3 transition-colors"><span className="text-gray-400 dark:text-gray-500 tracking-wide uppercase text-[10px] mt-0.5">Currently</span><span className="text-gray-900 dark:text-gray-200 text-right">Founder, LeadsClosr & Loopsocial</span></div>
                  <div className="flex justify-between items-start gap-4 border-b border-gray-200/50 dark:border-gray-800 pb-3 transition-colors"><span className="text-gray-400 dark:text-gray-500 tracking-wide uppercase text-[10px] mt-0.5">Markets</span><span className="text-gray-900 dark:text-gray-200 text-right">India → US / Aus</span></div>
                  <div className="flex justify-between items-start gap-4"><span className="text-gray-400 dark:text-gray-500 tracking-wide uppercase text-[10px] mt-1.5 transition-colors">Status</span><span className="text-green-600 dark:text-green-400 bg-green-100/50 dark:bg-green-500/10 px-3 py-1 rounded-full text-xs transition-colors text-right">Open to work</span></div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24 px-6 max-w-6xl mx-auto z-10 relative border-t border-gray-200/50 dark:border-gray-800/50 transition-colors">
          <FadeIn delay={0.1} direction="up">
            <h3 className="font-mono uppercase tracking-[0.2em] text-xs font-semibold text-gray-400 dark:text-gray-500 mb-16 border-b border-gray-300 dark:border-gray-800 pb-4 transition-colors">Skills</h3>
            
            <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
              <div className="flex-1">
                <h4 className="font-['Instrument_Serif'] italic text-3xl md:text-4xl text-gray-900 dark:text-white mb-8 transition-colors">Tech & Creative</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {['Vibe Coding Expert', 'AI Tools Specialist', 'AI Video Generation', 'AI Prompting', 'Artificial Intelligence (AI)', 'AI-Driven Content', 'Video Editing', 'Content Creation', 'Content Strategy', 'Content Marketing', 'Brand Strategy', 'Personal Branding'].map(skill => (
                    <span key={skill} className="bg-white/50 dark:bg-white/5 backdrop-blur-md border border-white/80 dark:border-white/10 px-3 py-1.5 md:px-6 md:py-3 rounded-full text-gray-800 dark:text-gray-300 text-[11px] sm:text-xs md:text-base font-medium shadow-[0_4px_15px_rgb(0,0,0,0.03)] dark:shadow-none hover:-translate-y-1 hover:shadow-[0_8px_20px_rgb(0,0,0,0.06)] dark:hover:bg-white/10 transition-all duration-300 cursor-default flex-grow text-center">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex-1">
                <h4 className="font-['Instrument_Serif'] italic text-3xl md:text-4xl text-gray-900 dark:text-white mb-8 transition-colors">Business & Marketing</h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {['Client Acquisition', 'Lead Generation', 'Social Media Outreach', 'Social Media Marketing', 'Social Media Management', 'Digital Marketing', 'Marketing', 'Agency Management'].map(skill => (
                     <span key={skill} className="bg-white/50 dark:bg-white/5 backdrop-blur-md border border-white/80 dark:border-white/10 px-3 py-1.5 md:px-6 md:py-3 rounded-full text-gray-800 dark:text-gray-300 text-[11px] sm:text-xs md:text-base font-medium shadow-[0_4px_15px_rgb(0,0,0,0.03)] dark:shadow-none hover:-translate-y-1 hover:shadow-[0_8px_20px_rgb(0,0,0,0.06)] dark:hover:bg-white/10 transition-all duration-300 cursor-default flex-grow text-center">
                       {skill}
                     </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-16 md:py-24 px-6 max-w-6xl mx-auto z-10 relative border-t border-gray-200/50 dark:border-gray-800/50 transition-colors">
          <FadeIn delay={0.1} direction="up">
            <h3 className="font-mono uppercase tracking-[0.2em] text-xs font-semibold text-gray-400 dark:text-gray-500 mb-16 border-b border-gray-300 dark:border-gray-800 pb-4 transition-colors">Experience</h3>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {projects.map((project, i) => (
              <FadeIn key={i} delay={0.2 + (i * 0.1)} direction="up">
                <Link href={project.link} target={project.link.startsWith('http') ? "_blank" : "_self"} rel={project.link.startsWith('http') ? "noopener noreferrer" : ""} className="bg-white/60 dark:bg-white/5 backdrop-blur-3xl border border-white/80 dark:border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_30px_60px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-500 h-full flex flex-col group relative overflow-hidden">
                  
                  {/* Subtle Gradient Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/[0.02] to-transparent dark:from-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    
                    {/* Top Section */}
                    <div className="flex justify-between items-start mb-10">
                      <span className="inline-flex px-4 py-2 bg-black/5 dark:bg-white/10 text-gray-800 dark:text-gray-200 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full transition-colors">
                        {project.type.split('/')[0].trim()}
                      </span>
                      
                      <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center group-hover:bg-black group-hover:border-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all duration-500 shadow-sm shrink-0">
                        <span className="transform -rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500">→</span>
                      </div>
                    </div>

                    {/* Middle Section */}
                    <h4 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900 dark:text-white leading-tight tracking-tight transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 font-medium mb-12 leading-[1.8] text-[15px] md:text-[17px] transition-colors flex-grow">
                      {project.desc}
                    </p>
                    
                    {/* Bottom Section */}
                    <div className="pt-8 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row gap-6 sm:gap-12 transition-colors mt-auto">
                      <div>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-bold block mb-2">Role</span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">{project.roles}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-bold block mb-2">Impact</span>
                        <span className="text-xl md:text-2xl font-['Instrument_Serif'] italic text-gray-800 dark:text-gray-200">{project.impact}</span>
                      </div>
                    </div>

                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Achievements Banner */}
        <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto z-10 relative">
          <FadeIn delay={0.1} direction="up" className="text-center max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-[70px] font-medium leading-[1.2] md:leading-[1.1] text-gray-900 dark:text-white tracking-tight transition-colors">
              Founded Loopsocial & LeadsClosr <span className="font-['Instrument_Serif'] italic font-normal text-gray-500 dark:text-gray-400 mx-1 md:mx-2 transition-colors">while studying</span> <br className="hidden lg:block"/> and working with clients across India to expand <span className="font-['Instrument_Serif'] italic font-normal text-gray-500 dark:text-gray-400 mx-1 md:mx-2 transition-colors">internationally</span>.
            </h2>
          </FadeIn>
        </section>

        {/* Experience & Education Timelines */}
        <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto z-10 relative border-t border-gray-200/50 dark:border-gray-800/50 transition-colors">
          <FadeIn delay={0.1} direction="up">
            <h3 className="font-mono uppercase tracking-[0.2em] text-xs font-semibold text-gray-400 dark:text-gray-500 mb-16 border-b border-gray-300 dark:border-gray-800 pb-4 transition-colors">Timeline</h3>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-24">
            {/* Experience */}
            <FadeIn delay={0.2} direction="up">
              <h4 className="font-['Instrument_Serif'] italic text-4xl mb-12 text-gray-900 dark:text-white transition-colors">Experience</h4>
              
              <div className="border-l border-gray-300 dark:border-gray-700 ml-2 pl-8 relative transition-colors mb-12">
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-black dark:bg-white rounded-full shadow-[0_0_0_4px_rgba(0,0,0,0.1)] dark:shadow-[0_0_0_4px_rgba(255,255,255,0.1)] transition-colors" />
                <div className="mb-2">
                  <span className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 uppercase bg-white/50 dark:bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 transition-colors">2024 — Present</span>
                </div>
                <h5 className="font-medium text-2xl mt-6 mb-3 text-gray-900 dark:text-white transition-colors">Founder & CEO, LeadsClosr</h5>
                <p className="text-gray-600 dark:text-gray-400 font-light leading-relaxed text-lg transition-colors">
                  Building an AI-powered client acquisition platform to automate outreach and book meetings efficiently.
                </p>
              </div>

              <div className="border-l border-gray-300 dark:border-gray-700 ml-2 pl-8 relative transition-colors">
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-black dark:bg-white rounded-full shadow-[0_0_0_4px_rgba(0,0,0,0.1)] dark:shadow-[0_0_0_4px_rgba(255,255,255,0.1)] transition-colors" />
                <div className="mb-2">
                  <span className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 uppercase bg-white/50 dark:bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 transition-colors">2024 — Present</span>
                </div>
                <h5 className="font-medium text-2xl mt-6 mb-3 text-gray-900 dark:text-white transition-colors">Founder, Loop Social</h5>
                <p className="text-gray-600 dark:text-gray-400 font-light leading-relaxed text-lg transition-colors">
                  Running an AI-driven content agency, working with clients across India, the US, and Australia.
                </p>
              </div>
            </FadeIn>

            {/* Education */}
            <FadeIn delay={0.3} direction="up">
              <h4 className="font-['Instrument_Serif'] italic text-4xl mb-12 text-gray-900 dark:text-white transition-colors">Education</h4>
              <div className="border-l border-gray-300 dark:border-gray-700 ml-2 pl-8 relative transition-colors">
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-gray-400 dark:bg-gray-600 rounded-full transition-colors" />
                <div className="mb-2">
                  <span className="text-xs font-mono tracking-widest text-gray-500 dark:text-gray-400 uppercase bg-white/50 dark:bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 transition-colors">Current Student</span>
                </div>
                <h5 className="font-medium text-2xl mt-6 mb-3 text-gray-900 dark:text-white transition-colors">CBSE Board</h5>
                <p className="text-gray-600 dark:text-gray-400 font-light leading-relaxed text-lg transition-colors">
                  Currently studying in Class 12. Balancing academics with running my two startups.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 md:py-24 px-6 max-w-6xl mx-auto z-10 relative border-t border-gray-200/50 dark:border-gray-800/50 transition-colors">
          <div className="text-center mb-24">
            <FadeIn delay={0.1} direction="up">
               <h3 className="font-mono uppercase tracking-[0.2em] text-xs font-semibold text-gray-400 dark:text-gray-500 mb-6 transition-colors">FAQ</h3>
               <h2 className="text-5xl md:text-7xl font-medium tracking-tight font-['Instrument_Serif'] italic text-gray-900 dark:text-white transition-colors">Your Questions, Answered</h2>
            </FadeIn>
          </div>

          <div className="grid lg:grid-cols-[400px_1fr] gap-12 lg:gap-24">
            
            {/* WhatsApp Card */}
            <FadeIn delay={0.2} direction="up">
              <div className="bg-gradient-to-br from-white/80 to-white/30 dark:from-white/10 dark:to-transparent backdrop-blur-3xl border border-white/60 dark:border-white/10 rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-none flex flex-col justify-between self-start relative overflow-hidden group transition-colors duration-700">
                <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-pink-200/40 dark:bg-pink-500/20 blur-[60px] rounded-full group-hover:bg-pink-300/40 dark:group-hover:bg-pink-500/30 transition-colors duration-700" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-3xl font-bold shadow-sm mb-12 transition-colors">
                    👋
                  </div>
                  <h4 className="text-2xl font-medium mb-2 leading-tight text-gray-900 dark:text-white transition-colors">Have a project in mind?</h4>
                  <p className="text-gray-500 dark:text-gray-400 font-light text-lg transition-colors">Message me on WhatsApp</p>
                </div>
                
                <button className="relative z-10 bg-black dark:bg-white text-white dark:text-black w-full py-4 rounded-full font-medium hover:bg-gray-900 dark:hover:bg-gray-200 transition-colors flex justify-center items-center gap-3 group/btn">
                  Let's chat <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </FadeIn>

            {/* Accordion List */}
            <div className="flex flex-col justify-center">
              {[
                {
                  q: "What is LeadsClosr?",
                  a: "LeadsClosr is an AI-powered client acquisition platform I founded. It helps businesses find qualified prospects, automate outreach and follow-ups, and book more meetings with less manual work using Deal Memory and an AI positioning coach."
                },
                {
                  q: "How does Loopsocial help businesses?",
                  a: "Loopsocial is an AI-driven content and management agency. We handle the entire content backend for creators and business owners—delivering a real system and real output so your personal brand grows every day."
                },
                {
                  q: "Are you available for freelance projects or consulting?",
                  a: "Yes, I am always open to discussing new opportunities, collaborations, or SaaS and content strategy consulting, especially for clients in India, the US, and Australia."
                },
                {
                  q: "How do you manage two startups while studying in Class 12?",
                  a: "I believe in starting fast and staying lean. By building efficient systems, leveraging AI, and maintaining clear processes, I can scale my businesses without wasting time."
                }
              ].map((faq, i) => (
                <FadeIn key={i} delay={0.3 + (i * 0.1)} direction="up">
                  <div 
                    className="border-b border-gray-300 dark:border-gray-700 py-8 cursor-pointer group transition-colors"
                    onClick={() => toggleFaq(i)}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="text-xl md:text-2xl font-medium text-gray-900 dark:text-white group-hover:text-gray-500 dark:group-hover:text-gray-300 transition-colors pr-4 md:pr-8">{faq.q}</h4>
                      <span className={`text-2xl md:text-3xl font-light transition-transform duration-500 flex-shrink-0 ${openFaq === i ? 'rotate-45 text-black dark:text-white' : 'text-gray-400 dark:text-gray-600'}`}>
                        +
                      </span>
                    </div>
                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFaq === i ? 'max-h-[300px] md:max-h-[200px] mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <p className="text-gray-600 dark:text-gray-400 font-light leading-relaxed pr-4 md:pr-8 text-base md:text-lg transition-colors">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 px-6 max-w-4xl mx-auto z-10 relative border-t border-gray-200/50 dark:border-gray-800/50 transition-colors">
          <FadeIn delay={0.1} direction="up">
            <h3 className="font-mono uppercase tracking-[0.2em] text-xs font-semibold text-gray-400 dark:text-gray-500 mb-6 transition-colors">Contact</h3>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-gray-900 dark:text-white transition-colors">Let's build something.</h2>
            <p className="text-gray-600 dark:text-gray-400 font-light text-lg mb-12 transition-colors">
              Feel free to reach out — I'm always open to discussing new opportunities, collaborations, or just a good conversation about ad creative.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: '✉️', name: 'Email', value: 'uptoparth@gmail.com', href: 'mailto:uptoparth@gmail.com', color: 'group-hover:bg-blue-500/10 dark:group-hover:bg-blue-500/20 group-hover:border-blue-400 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]' },
                { icon: '📱', name: 'WhatsApp', value: '+91 90418 90565', href: 'https://wa.me/919041890565', color: 'group-hover:bg-green-500/10 dark:group-hover:bg-green-500/20 group-hover:border-green-400 group-hover:shadow-[0_0_20px_rgba(34,197,94,0.15)]' },
                { icon: '💼', name: 'LinkedIn', value: 'linkedin.com/in/uptoparth', href: 'https://www.linkedin.com/in/uptoparth', target: '_blank', color: 'group-hover:bg-indigo-500/10 dark:group-hover:bg-indigo-500/20 group-hover:border-indigo-400 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]' },
                { icon: '📸', name: 'Instagram', value: '@uptoparth', href: 'https://instagram.com/uptoparth', target: '_blank', color: 'group-hover:bg-pink-500/10 dark:group-hover:bg-pink-500/20 group-hover:border-pink-400 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]' }
              ].map((link, i) => (
                <a key={i} href={link.href} target={link.target || '_self'} rel="noopener noreferrer" className={`group bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-2xl p-6 flex items-center gap-5 shadow-[0_4px_15px_rgb(0,0,0,0.03)] dark:shadow-none transition-all duration-500 overflow-hidden relative ${link.color}`}>
                  <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-sm flex items-center justify-center text-xl group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 relative z-10">
                    {link.icon}
                  </div>
                  <div className="relative z-10">
                    <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">{link.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 transition-colors">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Dark Footer (Floating Inset Design) */}
        <div className="p-4 md:p-6 pb-6 relative z-20">
          <footer className="bg-[#050505] text-white rounded-[2rem] md:rounded-[3rem] py-16 md:py-24 px-6 md:px-16 relative overflow-hidden flex flex-col items-center justify-between min-h-[450px] md:min-h-[650px] border border-gray-800 shadow-2xl">
            
            {/* Subtle noise texture & Light beam gradient */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[80%] bg-gradient-to-br from-white/10 to-transparent blur-[120px] rounded-full pointer-events-none transform -rotate-45" />

            {/* Center Content */}
            <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center w-full max-w-3xl mx-auto">
              <FadeIn delay={0.1} direction="up">
                <h2 className="text-5xl md:text-8xl lg:text-[110px] font-medium tracking-tight mb-8 flex flex-col sm:flex-row gap-1 sm:gap-3 justify-center items-center">
                  <span className="text-white">Let's</span>
                  <span className="text-[#666666]">Connect</span>
                </h2>
                <p className="text-gray-300 text-base md:text-lg font-light mb-12 max-w-md mx-auto leading-relaxed">
                  Feel free to contact me if having any questions.<br/>
                  I am available for new projects or just for chatting.
                </p>
                
                {/* Thick border pill button */}
                <div className="p-1.5 rounded-full border border-gray-700/50 bg-[#111111] inline-block shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                  <a href="mailto:uptoparth@gmail.com" className="bg-black text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-900 transition-colors flex items-center gap-3 group">
                    Click here to connect 
                    <span className="text-lg font-light transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Bottom Bar */}
            <div className="w-full mx-auto mt-16 md:mt-24 flex flex-col md:flex-row justify-between items-end gap-8 md:gap-0 relative z-10">
              
              {/* Copyright with top and bottom lines */}
              <div className="border-y border-gray-800 py-3 px-2 min-w-[200px]">
                <p className="text-xs text-gray-400 font-light tracking-wide">© Parth Goel, 2026</p>
              </div>
              
              {/* Social Links */}
              <div className="flex items-center gap-4">
                <Link href="https://wa.me/919041890565" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </Link>
                <Link href="#" aria-label="Twitter / X" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </Link>
                <Link href="https://instagram.com/uptoparth" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Floating Action Dock */}
      <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] flex items-center px-2 py-2 bg-white/95 dark:bg-[#111]/95 backdrop-blur-2xl rounded-full border border-gray-200 dark:border-gray-800 shadow-[0_10px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-colors duration-700">
        
        {/* Left Section: Navigation */}
        <div className="flex items-center px-2 gap-1">
          <Link href="#" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white group" title="Home">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          </Link>
          <Link href="#about" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white group" title="About">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          </Link>
        </div>
        
        <div className="w-[1px] h-6 bg-gray-200 dark:bg-gray-700 mx-1 transition-colors duration-700" />
        
        {/* Middle Section: Social / Contact */}
        <div className="flex items-center px-2 gap-1">
          <Link href="https://www.linkedin.com/in/uptoparth" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white group" title="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="group-hover:-translate-y-0.5 transition-transform"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </Link>
          <Link href="https://wa.me/919041890565" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white group" title="WhatsApp">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="group-hover:-translate-y-0.5 transition-transform"><path d="M11.42 21.815a10.027 10.027 0 01-5.115-1.39l-4.183 1.096 1.116-4.078a9.988 9.988 0 01-1.393-5.132C1.845 6.772 6.302 2.3 11.838 2.3c5.535 0 9.993 4.473 9.993 10.012 0 5.539-4.458 10.01-9.994 10.01h-.417zM11.838 4c-4.582 0-8.293 3.71-8.293 8.312 0 1.764.55 3.447 1.583 4.82l-.656 2.4 2.457-.644a8.311 8.311 0 004.91 1.573c4.58 0 8.292-3.71 8.292-8.312C20.13 7.71 16.418 4 11.838 4zm4.49 11.453c-.247-.123-1.46-.723-1.687-.807-.227-.084-.393-.123-.558.123-.166.246-.636.807-.78 9.72-.143.165-.287.185-.534.062-.247-.124-1.042-.384-1.986-1.226-.735-.655-1.23-1.465-1.374-1.711-.144-.247-.015-.38.109-.504.111-.11.247-.287.37-.43.123-.144.165-.246.247-.411.082-.165.041-.31-.02-.433-.062-.124-.558-1.347-.765-1.843-.201-.482-.405-.417-.558-.425-.144-.008-.31-.008-.475-.008-.165 0-.433.062-.66.31-.227.247-.866.847-.866 2.065 0 1.22.887 2.4 1.01 2.565.123.165 1.75 2.671 4.24 3.684 2.49 1.013 2.49.676 2.943.635.453-.041 1.46-.597 1.666-1.174.206-.577.206-1.072.144-1.174-.062-.103-.227-.165-.474-.288z"/></svg>
          </Link>
          <Link href="https://instagram.com/uptoparth" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white group" title="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </Link>
          <a href="mailto:uptoparth@gmail.com" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white group" title="Email">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
        </div>
      </div>

    </main>
  )
}
