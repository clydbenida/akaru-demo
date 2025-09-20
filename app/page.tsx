"use client";

import { Geo } from "next/font/google";
import "@styles/index.css"
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import FeaturedProjects from "@/src/components/FeaturedProjects";

const geo = Geo({
  weight: '400',
})

export default function Home() {
  const { scrollY, scrollYProgress } = useScroll()

  const heroOffset = useTransform(
    scrollYProgress, 
    [0, 0.4, 0.8], 
    ["0px", "-50vw", "-100vw"],
  )

  return (
    <>
      <motion.div 
        className="sticky-container"
        style={{
          translateX: heroOffset,
          transition: 'ease-in'
        }}
      >
        <motion.div className="hero-content">
          <nav>
            <ul>
              <li>Projects</li>
              <li>Blogs</li>
              <li>About Me</li>
              <li>Contact Me</li>
            </ul>
          </nav>
          <div className="hero-logo-container">
            <h1 className={`${geo.className} hero-logo`}>BBEN</h1>
            <p className="description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam id turpis non nibh viverra venenatis ac in odio. Maecenas fringilla ultricies orci ut efficitur. Donec sem tortor, tincidunt nec elementum vel.
            </p>
          </div>
          <footer>
            <ul>
              <li>Facebook</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
              <li>Instagram</li>
            </ul>
          </footer>
        </motion.div>

        {/* Featured projects */}
        <FeaturedProjects />
      </motion.div>
      <footer className="main-footer">
        <div>
          <h1 className={`${geo.className} hero-logo`}>BBEN</h1>
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam id turpis non nibh viverra venenatis ac in odio. Maecenas fringilla ultricies orci ut efficitur. Donec sem tortor, tincidunt nec elementum vel.
          </p>
        </div>
      </footer>
    </>
  );
}
