"use client";

import { useEffect, useState } from "react";

const allBrands = [
  "TVS Air Springs", "BHEL", "BGR Energy", "Reliance Power", 
  "Switch", "NUPPL", "Global TVS", "Prakash SMK", 
  "Tralcka", "Ideal Boiler Spares", "GEECO", "RIBO"
];

// Duplicate for infinite scroll effect (6 times to ensure screen coverage)
const createMarquee = (arr: string[]) => [...arr, ...arr, ...arr, ...arr, ...arr, ...arr];

export default function Customers() {
  const [tracks, setTracks] = useState({
    t1: allBrands.slice(0, 4),
    t2: allBrands.slice(4, 8),
    t3: allBrands.slice(8, 12)
  });

  useEffect(() => {
    // Randomly shuffle brands on client mount so it's different every page load
    const shuffled = [...allBrands].sort(() => Math.random() - 0.5);
    setTracks({
      t1: shuffled.slice(0, 4),
      t2: shuffled.slice(4, 8),
      t3: shuffled.slice(8, 12)
    });
  }, []);

  const items1 = createMarquee(tracks.t1);
  const items2 = createMarquee(tracks.t2);
  const items3 = createMarquee(tracks.t3);

  const Card = ({ customer }: { customer: string }) => (
    <div className="mx-4 md:mx-6 px-6 py-4 bg-white/5 backdrop-blur-sm rounded-lg shadow-md outline outline-1 outline-white/10 flex items-center justify-center min-w-[200px] text-slate-300 font-medium tracking-wide hover:text-white hover:bg-white/10 hover:outline-brand-orange-start/50 hover:shadow-[0_0_15px_rgba(255,107,53,0.3)] transition-all duration-300 cursor-default">
      {customer}
    </div>
  );

  return (
    <section id="customers" className="py-20 bg-neutral-950/90 backdrop-blur-xl overflow-hidden border-y border-white/10 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
          Trusted by Industry Leaders
        </h2>
      </div>

      <div className="relative w-full overflow-hidden flex flex-col gap-6 z-10 py-2">
        {/* Left/Right fading edges matching the dark background */}
        <div className="absolute left-0 top-0 w-24 md:w-40 h-full bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-24 md:w-40 h-full bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none"></div>
        
        {/* Track 1: Right to Left */}
        <div className="flex w-max animate-[marquee-left_30s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap">
          {items1.map((customer, index) => (
            <Card key={`t1-${index}-${customer}`} customer={customer} />
          ))}
        </div>

        {/* Track 2: Left to Right */}
        <div className="flex w-max animate-[marquee-right_35s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap">
          {items2.map((customer, index) => (
            <Card key={`t2-${index}-${customer}`} customer={customer} />
          ))}
        </div>

        {/* Track 3: Right to Left */}
        <div className="flex w-max animate-[marquee-left_25s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap">
          {items3.map((customer, index) => (
            <Card key={`t3-${index}-${customer}`} customer={customer} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 6)); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(calc(-100% / 6)); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
