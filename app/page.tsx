"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Heart, PartyPopper, Cake, Smartphone } from "lucide-react";
import confetti from "canvas-confetti";

export default function BirthdayPage() {
  const [showGift, setShowGift] = useState(false);

  const handleReveal = () => {
    setShowGift(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FF90E8", "#FFC900", "#23A6F0", "#00E054"],
    });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] p-4 flex flex-col items-center justify-center font-sans overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed top-10 left-[-20px] w-24 h-24 bg-[#FF90E8] rounded-full border-4 border-black opacity-20" />
      <div className="fixed bottom-20 right-[-10px] w-32 h-32 bg-[#FFC900] rounded-full border-4 border-black opacity-20" />
      <div className="fixed top-1/3 right-10 w-16 h-16 bg-[#23A6F0] rotate-12 border-4 border-black opacity-20" />

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Main Card */}
        <div className="bg-white border-4 border-black p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-xl relative">
          
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-block bg-[#FFC900] border-4 border-black px-4 py-2 rotate-[-2deg] mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <h1 className="text-3xl font-black uppercase tracking-tighter">
                Happy Birthday!
              </h1>
            </motion.div>
            <h2 className="text-xl font-bold mt-2">To my favorite Sister 💖</h2>
          </div>

          {/* Image/Icon Area */}
          <div className="flex justify-center mb-8 relative h-40 items-center">
            <AnimatePresence mode="wait">
              {!showGift ? (
                <motion.div
                  key="cake"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0, rotate: 180 }}
                  className="bg-[#FF90E8] w-32 h-32 rounded-full border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <Cake size={64} className="text-black" />
                </motion.div>
              ) : (
                <motion.div
                  key="iphone"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="bg-[#23A6F0] w-32 h-32 rounded-full border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
                >
                  <Smartphone size={64} className="text-black z-10" />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-[conic-gradient(at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-30"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Content Area */}
          <div className="space-y-6 text-center">
            {!showGift ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <p className="text-lg font-bold border-2 border-black p-4 bg-[#E0E7FF] rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  Wishing you the best day ever! I got you something special... 👀
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05, rotate: -1 }}
                  whileTap={{ scale: 0.95, translate: "4px 4px" }}
                  onClick={handleReveal}
                  className="w-full bg-[#00E054] text-black font-black text-xl py-4 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all flex items-center justify-center gap-2 hover:bg-[#00c94a]"
                >
                  <Gift size={24} />
                  SHOW GIFT
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                 <div className="bg-[#FF90E8] border-4 border-black p-6 rotate-1 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <h3 className="text-2xl font-black mb-2 uppercase">SURPRISE!</h3>
                  <p className="text-xl font-bold leading-tight">
                    You already got your iPhone 😜📱
                  </p>
                </div>
                
                <div className="flex justify-center gap-2">
                   <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                   >
                     <PartyPopper size={32} className="text-[#FFC900]" />
                   </motion.div>
                   <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                   >
                     <Heart size={32} fill="black" className="text-black" />
                   </motion.div>
                </div>
                
                 <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.reload()}
                  className="text-sm font-bold underline decoration-2 underline-offset-4 hover:text-[#23A6F0]"
                >
                  Replay Animation ↺
                </motion.button>
              </motion.div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
            <p className="font-bold text-sm bg-black text-white inline-block px-3 py-1 -rotate-2">
                Made with ❤️ by your Brother
            </p>
        </div>
      </motion.div>
    </div>
  );
}
