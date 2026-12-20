'use client';
import React from "react";
import { motion, useScroll, useSpring, useMotionValue } from "framer-motion";
import { MessageCircle } from "lucide-react";

/**
 * Site-wide motion layer:
 * - gradient scroll-progress bar at the very top
 * - soft cursor glow that follows the mouse (desktop only)
 * - floating WhatsApp button with a gentle pulse
 */
export default function MotionFX() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const glowX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const glowY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  React.useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 250);
      mouseY.set(e.clientY - 250);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[100] origin-left bg-gradient-to-r from-primary via-blue-400 to-amber-500"
      />
      {/* Cursor glow */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed top-0 left-0 z-[1] hidden lg:block h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(26,115,232,0.10)_0%,transparent_65%)]"
      />
      {/* Floating WhatsApp */}
      <motion.a
        href="https://wa.me/8801791997966?text=Hi%20Tuhin%2C%20I%20found%20your%20website%20tauhid.me%20and%20I%20want%20to%20discuss%20my%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 16 }}
        whileHover={{ scale: 1.1, rotate: 4 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)]"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
        <MessageCircle className="relative h-7 w-7" />
      </motion.a>
    </>
  );
}
