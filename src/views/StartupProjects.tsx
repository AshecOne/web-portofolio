"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/Container";

interface IStartupProjectsProps {}

const carouselImages = [
  { src: "/pocketmine.png", alt: "PocketMine App" },
  { src: "/pocketmine-1.png", alt: "PocketMine Mining Site" },
  { src: "/pocketmine-2.png", alt: "PocketMine Features" },
];

const SLIDE_WIDTH = 921;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.6, ease: "easeOut" as const, delay },
});

const StartupProjects: React.FunctionComponent<IStartupProjectsProps> = (
  props
) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="startup" className="py-16 bg-blue-50">
      <Container>
        <motion.h1
          {...fadeUp()}
          className="text-4xl md:text-5xl font-bold my-5 xl:my-14 text-center text-gray-800"
        >
          My Startup Projects
        </motion.h1>

        {/* PocketMine Project */}
        <div className="mb-16">
          <div className="flex flex-col h-full p-4 mb-10">

            {/* Mobile: image flush to the left */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.1 }}
              className="md:hidden mb-8 -ml-4"
            >
              <Image
                src="/pocketmine-mobile.png"
                alt="PocketMine Mobile App"
                width={340}
                height={630}
                layout="intrinsic"
                quality={100}
                className="rounded-2xl"
              />
            </motion.div>

            {/* Desktop: carousel + logo */}
            <div className="hidden md:flex flex-row items-center justify-center mb-8 gap-6 md:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.1 }}
                className="mb-4 mr-0 md:mb-0 relative overflow-hidden rounded-lg"
                style={{ width: SLIDE_WIDTH, height: 548 }}
              >
                <div
                  className="flex h-full transition-transform duration-700 ease-in-out"
                  style={{
                    width: `${carouselImages.length * SLIDE_WIDTH}px`,
                    transform: `translateX(-${currentSlide * SLIDE_WIDTH}px)`,
                  }}
                >
                  {carouselImages.map((img, index) => (
                    <div key={index} style={{ width: SLIDE_WIDTH, flexShrink: 0 }}>
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={SLIDE_WIDTH}
                        height={548}
                        layout="intrinsic"
                        quality={100}
                        className="rounded-lg"
                      />
                    </div>
                  ))}
                </div>
                {/* Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide ? "bg-white w-4" : "bg-white/50 w-2"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.2 }}
                className="flex items-center"
              >
                <Image
                  src="/pocketmine-logo.png"
                  alt="PocketMine Logo"
                  width={200}
                  height={200}
                  layout="intrinsic"
                  quality={100}
                />
              </motion.div>
            </div>

            {/* Content */}
            <div className="flex flex-col items-center justify-center">
              <motion.h1
                {...fadeUp(0.2)}
                className="text-center text-2xl font-bold mb-2"
              >
                PocketMine
              </motion.h1>
              <motion.p
                {...fadeUp(0.3)}
                className="md:hidden text-center text-md font-medium mb-6 px-4"
              >
                A SaaS mobile app for mining block model visualization —
                interactive maps, cross-sections, and depth analysis. Also
                features a GPS-based fleet management system for real-time
                vehicle monitoring. Co-Founded at PT Inovasi Sistem Handal.
              </motion.p>
              <motion.p
                {...fadeUp(0.3)}
                className="hidden md:block text-center text-md font-medium md:text-xl md:px-8 lg:text-lg mb-6 lg:px-32"
              >
                A SaaS mobile application for mining block model data analysis,
                developed as Co-Founder at PT Inovasi Sistem Handal. PocketMine
                enables mining professionals to visualize and interact with
                geological data directly from their mobile devices — featuring
                interactive block model maps, cross-section analysis, depth
                visualization, and real-time data processing. Beyond
                visualization, the platform also includes a fleet management
                system with GPS tracker integration for real-time mining vehicle
                monitoring and operations optimization. Built on a
                subscription-based model with scalable server infrastructure to
                support reliable delivery across field environments.
              </motion.p>
              <motion.a
                {...fadeUp(0.4)}
                href="https://play.google.com/store/apps/details?id=com.softroc.mine.lite"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 px-8 lg:py-4 lg:px-8 lg:text-lg md:py-6 md:px-12 md:text-xl rounded-full shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-105 transform"
              >
                Download on Play Store
              </motion.a>
            </div>
          </div>
        </div>

        {/* Kawal Banjir Sumatra Project */}
        <div className="mb-16">
          <div className="flex flex-col h-full p-4 mb-10">

            {/* Mobile: image centered */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.1 }}
              className="md:hidden mb-8 flex justify-center"
            >
              <Image
                src="/kawal-banjir-mobile.png"
                alt="Kawal Banjir Sumatra Mobile"
                width={242}
                height={445}
                layout="intrinsic"
                quality={100}
                className="rounded-2xl"
              />
            </motion.div>

            {/* Desktop: image + logo */}
            <div className="hidden md:flex flex-row items-center justify-center mb-8 gap-6 md:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.1 }}
              >
                <Image
                  src="/kawal-banjir.png"
                  alt="Kawal Banjir Sumatra Desktop"
                  width={921}
                  height={548}
                  layout="intrinsic"
                  quality={100}
                  className="rounded-lg"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.2 }}
                className="flex items-center"
              >
                <Image
                  src="/kawal-banjir-logo.png"
                  alt="Kawal Banjir Sumatra Logo"
                  width={200}
                  height={200}
                  layout="intrinsic"
                  quality={100}
                />
              </motion.div>
            </div>

            {/* Content */}
            <div className="flex flex-col items-center justify-center">
              <motion.h1
                {...fadeUp(0.2)}
                className="text-center text-2xl font-bold mb-2"
              >
                Kawal Banjir Sumatra
              </motion.h1>
              <motion.p
                {...fadeUp(0.3)}
                className="md:hidden text-center text-md font-medium mb-6 px-4"
              >
                Platform monitoring banjir real-time untuk Pulau Sumatra dengan
                peta interaktif dan sistem pelaporan berbasis komunitas.
              </motion.p>
              <motion.p
                {...fadeUp(0.3)}
                className="hidden md:block text-center text-md font-medium md:text-xl md:px-8 lg:text-lg mb-6 lg:px-32"
              >
                A real-time flood monitoring and crowdsourced reporting platform
                for Sumatra Island. Built to improve disaster response and
                situational awareness, it features interactive Mapbox
                visualization, victim statistics per region, severity-level
                categorization, and timeline-based tracking. Community members
                can submit flood reports with media documentation, while the
                public can search and filter events by location or description —
                keeping everyone informed during emergencies.
              </motion.p>
              <motion.a
                {...fadeUp(0.4)}
                href="https://kawalbanjirsumatra.site"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 px-8 lg:py-4 lg:px-8 lg:text-lg md:py-6 md:px-12 md:text-xl rounded-full shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-105 transform"
              >
                Visit Website
              </motion.a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default StartupProjects;
