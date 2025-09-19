"use client";

import { Geo } from "next/font/google";
import "@styles/index.css"
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";

const geo = Geo({
  weight: '400',
})

export default function Home() {
  const { scrollY, scrollYProgress } = useScroll()

  const img1RawHeight = useTransform(
    scrollYProgress, 
    [0, 0.3], 
    ["300px", "350px"],
  );

  const img1Height = useSpring(img1RawHeight, {
    stiffness: 120, // how "tight" the spring is
    damping: 20,    // how much it resists oscillation
    mass: 0.5,      // how heavy it feels
  });


  const img2Height = useTransform(
    scrollYProgress, 
    [0.2, 0.4], 
    ["200px", "350px"],
  );
  const img3Height = useTransform(
    scrollYProgress, 
    [0.3, 0.5], 
    ["100px", "350px"],
  );

  const project1RawWidth = useTransform(
    scrollYProgress, 
    [0, 0.3], 
    ["25vw", "45vw"]
  );

  const project1Width = useSpring(project1RawWidth, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });

  const project2RawWidth = useTransform(
    scrollYProgress, 
    [0, 0.5], 
    ["15vw", "45vw"]
  );

  const project2Width = useSpring(project2RawWidth, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });

  const project3RawWidth = useTransform(
    scrollYProgress, 
    [0, 0.7], 
    ["10vw", "45vw"]
  );

  const project3Width = useSpring(project3RawWidth, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });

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
        <div className="featured-projects">
          <motion.div
            className="project-1"
            style={{
              width: project1Width,
            }}
          >
            <div className="project-img-container">
              <motion.div
                className="project-img"
                style={{
                  height: img1Height,
                  transition: 'ease-in'
                }}
              />
            </div>
          </motion.div>
          <motion.div 
            className="project-2"
            style={{
              width: project2Width
            }}
          >
            <motion.div
              className="project-img"
              style={{
                height: img2Height,
                transition: 'ease-in'
              }}
            />
          </motion.div>
          <motion.div 
            className="project-3"
            style={{
              width: project3Width
            }}
          >
            <motion.div
              className="project-img"
              style={{
                height: img3Height,
                transition: 'ease-in'
              }}
            />
          </motion.div>
        </div>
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
