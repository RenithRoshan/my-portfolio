
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import SectionWithStars from './SectionWithStars';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const projects = [
  {
    title: 'LoveMeterXP - Relationship Calculator',
    subtitle: 'A fun relationship compatibility calculator based on the FLAMES game.',
    image: '/images/lovemeterxp.png',
    alt: 'Screenshot of lovemeterxp website',
    url: 'https://lovemeterxp.netlify.app/',
    description:
      'FLAMES is an interactive relationship calculator that predicts relationships using two names. It implements the traditional FLAMES algorithm to generate six possible relationship outcomes. The application features dynamic results, relationship tips, and a backend powered by Node.js, Express, and MongoDB.',
    features: [
    <>Interactive <strong>FLAMES relationship calculator</strong> using two names</>,
    <>Implements the classic <strong>FLAMES elimination algorithm</strong></>,
    <>Displays six relationship outcomes with <strong>dynamic result images</strong></>,
    <>Backend integration with <strong>Node.js, Express, and MongoDB</strong></>,
    <>Helpful <strong>relationship tips and suggestions</strong></>,
    ],
 },
  {
    title: 'DevForgeAI - AI-Powered Code Generator',
    subtitle: 'An AI-powered VS Code extension for intelligent code generation.',
    image: '/images/DevForgeAI.png',
    alt: 'Screenshot of DevForgeAI',
    url: 'https://vscode.dev/extension/RenithRoshanJ.devforgeai',
    description:
      'DevForgeAI helps developers generate code directly inside Visual Studio Code using natural language instructions. Powered by Google Gemini AI, it converts selected comments into functional code and inserts the results directly into the editor.',
    features: [
    <>AI-powered <strong>code generation</strong> from natural language comments</>,
    <>Seamless <strong>Visual Studio Code integration</strong></>,
    <>Supports <strong>single-line and multi-line comments</strong></>,
    <>Customizable <strong>Google Gemini AI models</strong></>,
    <>Automatically <strong>inserts generated code</strong> into the editor</>,
  ],
  },
  {
    title: 'SnapSummaryAI - AI Text Summarizer',
    subtitle: 'An AI-powered text summarization platform built with React.',
    image: '/images/SnapSummaryAI.png',
    alt: 'Screenshot of SnapSummaryAI website',
    url: 'https://snap-summaryai.netlify.app/',
    description:
      'SnapSummaryAI transforms lengthy text into concise and meaningful summaries using Google Gemini AI. It offers customizable summary lengths and writing tones, making information easier to understand and consume.',
    features: [
    <>AI-powered <strong>text summarization</strong> using Google Gemini API</>,
    <>Customizable <strong>summary lengths</strong> for different needs</>,
    <>Multiple <strong>writing tones</strong> for personalized summaries</>,
    <>Generates <strong>structured and easy-to-read summaries</strong></>,
    <>Convenient <strong>copy and download</strong> functionality</>,
  ],
  },
  {
    title: 'Calcura - Voice-Enabled Calculator',
    subtitle: 'A smart calculator with speech recognition capabilities.',
    image: '/images/calcura.png',
    alt: 'Screenshot of calcura website',
    url: 'https://calcuravoicecalculator.netlify.app/',
    description:
      'Calcura is a voice-enabled calculator designed to make mathematical calculations simple and convenient. It supports standard arithmetic operations, voice-based input, and spoken results through an interactive interface.',
    features: [
    <>Interactive <strong>calculator interface</strong> with basic arithmetic operations</>,
    <>Voice-powered <strong>calculation input</strong> using speech recognition</>,
    <>Supports spoken <strong>mathematical expressions</strong></>,
    <>Text-to-speech <strong>calculation result announcements</strong></>,
    <>Accurate <strong>expression evaluation</strong> powered by Math.js</>,
  ],

  },
];

export default function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextProject = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const project = projects[current];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeInOut' as const },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.35, ease: 'easeInOut' as const },
    }),
  };

  return (
    <SectionWithStars className="w-full px-5 sm:px-6 md:px-12 xl:px-24 mt-[120px] mb-20">

      {/* Section Heading */}
      <motion.div
        className="text-center"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-semibold leading-[38px] sm:leading-[40px] md:leading-[45px] tracking-[-0.02em] text-[#E6E6F1]">
          <span className="text-bg">Crafted in the Moonlight</span>
        </h2>

        <p className="mt-4 text-[14px] sm:text-[15px] md:text-[16px] leading-[22px] sm:leading-[24px] text-[#FFDFAF] mx-auto px-2">
          <span className="text-bg">
            Four projects that showcase my dedication, creativity, and late-night focus — built to be both functional and beautiful.
          </span>
        </p>
      </motion.div>

      {/* Project Slider */}
      <div className="relative mt-[65px] max-w-[1300px] mx-auto">

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="group w-full bg-[#10121B] border border-[#3F4454] shadow-[0px_4px_12px_rgba(255,255,255,0.06)] flex flex-col lg:flex-row overflow-hidden transition-all duration-300 hover:ring-2 hover:ring-[#A18AFF] hover:shadow-[0px_0px_12px_rgba(161,138,255,0.6)]"
          >

            {/* Project Image */}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-[500px] xl:w-[525px] h-[240px] sm:h-[300px] lg:h-[478px] relative pt-4 px-4 lg:pt-[15px] lg:pl-[12px] flex justify-center items-center cursor-pointer shrink-0"
            >
              <Image
                src={project.image}
                alt={project.alt}
                width={525}
                height={478}
                className="object-contain max-h-full"
              />
            </a>

            {/* Project Details */}
            <div className="flex-1 px-5 sm:px-8 md:px-10 py-6 flex flex-col">

              <div className="flex flex-col items-center">
                <h3 className="text-[22px] sm:text-[24px] md:text-[26px] lg:text-[28px] font-bold text-[#E6E6F1] leading-[30px] sm:leading-[32px] md:leading-[34px] lg:leading-[36px] text-center">
                  {project.title}
                </h3>

                <p className="italic text-[#FFDFAF] mt-2 sm:mt-3 text-[14px] sm:text-[15px] md:text-[16px] leading-[22px] sm:leading-[24px] text-center max-w-lg">
                  {project.subtitle}
                </p>
              </div>

              <div className="mt-5 flex-1">
                <p className="text-[#B0B3C5] text-[14px] sm:text-[15px] md:text-[16px] leading-[22px] sm:leading-[24px]">
                  {project.description}
                </p>

                <ul className="mt-4 pl-1 space-y-2 lg:space-y-3 text-[#B0B3C5] text-[14px] sm:text-[15px] md:text-[16px] leading-[22px] sm:leading-[24px] list-none">
                  {project.features.map((feature, index) => (
                    <li key={index}>
                      ★ {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Live Demo */}
              <div className="flex justify-center mt-6">
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block px-8 py-2.5 bg-[#FFDFAF] text-[#03040A] font-medium text-[14px] sm:text-[15px] md:text-[16px] tracking-[0.05em] hover:bg-[#FFEDC2] transition-colors duration-300 cursor-pointer"
                  >
                    Live Demo
                  </motion.span>
                </Link>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-8 mt-10">

          <button
            onClick={prevProject}
            aria-label="Previous project"
            className="w-11 h-11 flex items-center justify-center border border-[#FFDFAF] text-[#FFDFAF] hover:bg-[#FFDFAF] hover:text-[#03040A] transition-all duration-300 text-2xl"
          >
            &#8592;
          </button>

          <div className="flex items-center gap-3">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > current ? 1 : -1);
                  setCurrent(index);
                }}
                aria-label={`Go to project ${index + 1}`}
                aria-current={current === index ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === index
                    ? 'w-9 bg-[#FFDFAF]'
                    : 'w-2.5 bg-[#77798A] hover:bg-[#FFDFAF]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextProject}
            aria-label="Next project"
            className="w-11 h-11 flex items-center justify-center border border-[#FFDFAF] text-[#FFDFAF] hover:bg-[#FFDFAF] hover:text-[#03040A] transition-all duration-300 text-2xl"
          >
            &#8594;
          </button>

        </div>

        {/* Project Counter */}
        <p className="text-center text-[#B0B3C5] text-sm mt-5 tracking-widest">
          {String(current + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </p>

      </div>
    </SectionWithStars>
  );
}
