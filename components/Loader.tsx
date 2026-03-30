"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const messages = [
  "Simulating your life choices...",
  "Exploring alternate timelines...",
  "Balancing risk, dreams, and reality...",
  "Projecting your next decade...",
];

export default function Loader({ show }: { show: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!show) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 1300);
    return () => clearInterval(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070512]/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="glass rounded-3xl px-8 py-8 text-center">
            <motion.div
              className="mx-auto mb-5 h-16 w-16 rounded-full border-4 border-white/20 border-t-fuchsia-400"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <motion.p
              key={index}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              className="text-lg text-white"
            >
              {messages[index]}
            </motion.p>
            <div className="mt-4 flex justify-center gap-2">
              {[0, 1, 2].map((dot) => (
                <motion.div
                  key={dot}
                  className="h-2.5 w-2.5 rounded-full bg-sky-300"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
                  transition={{
                    duration: 1,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: dot * 0.2,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
