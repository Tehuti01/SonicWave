import React from 'react';

// --- Sub-components for the Landing Page ---

const HeroSection = () => (
  <div className="relative flex h-screen items-center justify-center">
    <div className="spotlight-effect"></div>
    <div className="particle-canvas"></div>
    <div className="w-full max-w-4xl p-8 text-center">
      <div className="console-chassis rounded-xl bg-gradient-to-br from-gray-900 to-black p-6 shadow-2xl shadow-cyan-500/10">
        <div className="console-details grid grid-cols-5 gap-6">
          <div className="flex flex-col items-center justify-between space-y-4">
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
            <div className="h-20 w-4 rounded-full bg-gray-800"><div className="h-1/2 w-full rounded-full bg-cyan-400"></div></div>
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-4">
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
            <div className="h-20 w-4 rounded-full bg-gray-800"><div className="h-3/4 w-full rounded-full bg-cyan-400"></div></div>
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
          </div>
          <div className="col-span-1 flex items-center justify-center">
            <div className="console-orb relative flex h-48 w-48 items-center justify-center rounded-full bg-black">
              <div className="absolute h-full w-full rounded-full bg-cyan-400 opacity-20 blur-2xl"></div>
              <svg className="h-32 w-32 animate-pulse text-cyan-400" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <line x1="12" x2="12" y1="2" y2="6"></line>
                <line x1="12" x2="12" y1="18" y2="22"></line>
                <line x1="6" x2="2" y1="12" y2="12"></line>
                <line x1="22" x2="18" y1="12" y2="12"></line>
              </svg>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-4">
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
            <div className="h-20 w-4 rounded-full bg-gray-800"><div className="h-1/3 w-full rounded-full bg-cyan-400"></div></div>
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-4">
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
            <div className="h-20 w-4 rounded-full bg-gray-800"><div className="h-2/3 w-full rounded-full bg-cyan-400"></div></div>
            <div className="h-10 w-10 rounded-full bg-gray-700 ring-2 ring-gray-600"></div>
          </div>
        </div>
        <div className="console-details mt-6 flex justify-center space-x-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" style={{ animationDelay: '0.1s' }}></div>
          <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-400/50" style={{ animationDelay: '0.3s' }}></div>
          <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" style={{ animationDelay: '0.5s' }}></div>
          <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-400/50" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  </div>
);

const FeaturesSection = () => (
  <div id="features" className="px-4 md:px-10 lg:px-20 xl:px-40 py-16 bg-[#0D0D0D]">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="flex flex-col gap-6">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Beyond Emulation. <br/> True Enhancement.</h2>
        <p className="text-lg text-gray-400">SONIC AI transcends traditional audio mastering by leveraging advanced neural networks to analyze and enhance audio with unparalleled precision. Unlike emulations that merely mimic existing hardware, SONIC AI intelligently adapts to the unique characteristics of each track, delivering a truly bespoke mastering experience.</p>
      </div>
      <div className="w-full h-full min-h-[400px] bg-center bg-no-repeat bg-contain" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAbGPIgc5tQbu6Bm2HgbNmvugsDhIrYXNBunedBMDxHqiB1bdWr0uiW-zIdSRGJo5aJ_50ZGtovBTtfnvWTyhAVKZsy4GxqTzNUpI8vCJpaEhjAQY2966MsJWFMQpMRfrDo6ABJ4AprMwJxnTiptJAtJ5U-XKtmfiY5dXbn8xcRrMhaAXn1Fj18Wu8C2AHhecKisUxafzXrZKAq0gErxE8AGBnRGwakVpw8jOCSXFQ8CnteIEPnNrKmC1uGvL9S39xr-JptBAvHU9w")' }}></div>
    </div>
    <div className="mt-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Feature Cards */}
        <div className="group/feature bg-gradient-to-br from-[#1A1A1A] to-[#111111] p-6 rounded-lg border border-transparent hover:border-cyan-400 transition-all duration-300 transform hover:scale-105"><div className="flex flex-col gap-4"><span className="material-symbols-outlined text-cyan-400 text-4xl"> auto_awesome </span><div><h3 className="text-xl font-bold">AI Mastering Engine</h3><p className="text-gray-400 mt-2">Experience the power of AI-driven mastering that adapts to your music's unique needs.</p></div></div></div>
        <div className="group/feature bg-gradient-to-br from-[#1A1A1A] to-[#111111] p-6 rounded-lg border border-transparent hover:border-cyan-400 transition-all duration-300 transform hover:scale-105"><div className="flex flex-col gap-4"><span className="material-symbols-outlined text-cyan-400 text-4xl"> track_changes </span><div><h3 className="text-xl font-bold">Clarity &amp; Detail</h3><p className="text-gray-400 mt-2">Enhance the clarity and detail of your tracks, revealing nuances you never knew existed.</p></div></div></div>
        <div className="group/feature bg-gradient-to-br from-[#1A1A1A] to-[#111111] p-6 rounded-lg border border-transparent hover:border-cyan-400 transition-all duration-300 transform hover:scale-105"><div className="flex flex-col gap-4"><span className="material-symbols-outlined text-cyan-400 text-4xl"> volume_up </span><div><h3 className="text-xl font-bold">Perfect Loudness</h3><p className="text-gray-400 mt-2">Achieve optimal loudness levels without sacrificing dynamic range or introducing distortion.</p></div></div></div>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => (
  <div className="w-full bg-black py-20">
    <div className="relative w-full overflow-hidden">
      <div className="flex animate-[carousel_40s_linear_infinite] group-hover:[animation-play-state:paused]">
        {/* Testimonial Cards */}
        <div className="flex flex-col gap-8 p-8 max-w-sm md:max-w-md"><p className="text-xl font-medium">"This AI mastering suite has revolutionized my workflow. The quality is unmatched, and it's incredibly user-friendly."</p><div className="flex items-center gap-4"><div><p className="font-bold">Alex Turner</p><p className="text-gray-400">Grammy-Winning Producer</p></div></div></div>
        <div className="flex flex-col gap-8 p-8 max-w-sm md:max-w-md"><p className="text-xl font-medium">"I've tried other mastering tools, but nothing compares to this. It's intuitive, powerful, and the results speak for themselves."</p><div className="flex items-center gap-4"><div><p className="font-bold">Maya Rodriguez</p><p className="text-gray-400">Audio Engineer</p></div></div></div>
      </div>
    </div>
  </div>
);

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
    </>
  );
}
