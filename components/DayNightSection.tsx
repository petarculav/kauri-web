'use client'

import { useState } from 'react'

export default function DayNightSection() {
  const [activeTab, setActiveTab] = useState<'day' | 'night'>('day')

  return (
    <section
      id="day-night"
      className={`py-20 transition-colors duration-300 ${
        activeTab === 'night' ? 'bg-kauri-dark' : 'bg-kauri-white'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2
            className={`font-headline text-4xl md:text-5xl font-bold text-center mb-12 transition-colors duration-300 ${
              activeTab === 'night' ? 'text-kauri-white' : 'text-kauri-dark'
            }`}
          >
            Two Worlds, One Experience
          </h2>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div
              className={`inline-flex rounded-full p-2 shadow-lg border transition-colors duration-300 ${
                activeTab === 'night'
                  ? 'bg-kauri-teal/10 border-kauri-teal/40'
                  : 'bg-kauri-teal/20 border-kauri-teal/40'
              }`}
            >
              <button
                onClick={() => setActiveTab('day')}
                className={`px-8 py-4 rounded-full font-semibold transition-all ${
                  activeTab === 'day'
                    ? 'bg-kauri-copper text-kauri-white shadow-lg transform scale-105'
                    : activeTab === 'night'
                      ? 'text-kauri-white/90 hover:text-kauri-copper'
                      : 'text-kauri-dark hover:text-kauri-copper'
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setActiveTab('night')}
                className={`px-8 py-4 rounded-full font-semibold transition-all ${
                  activeTab === 'night'
                    ? 'bg-kauri-grey text-kauri-teal shadow-lg transform scale-105 border border-kauri-teal/50'
                    : 'text-kauri-dark hover:text-kauri-teal'
                }`}
              >
                Night
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="relative">
            {/* Day Content */}
            <div
              className={`transition-all duration-500 ${
                activeTab === 'day'
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 absolute translate-y-10 pointer-events-none'
              }`}
            >
              <div className="bg-kauri-teal/10 rounded-2xl p-8 md:p-12 shadow-xl border border-kauri-teal/30">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="font-headline text-3xl md:text-4xl font-bold text-kauri-dark mb-4">
                      Coffee by Day
                    </h3>
                    <p className="text-lg text-kauri-dark/80 mb-6">
                      Start your day right with our carefully selected coffee
                      beans, expertly brewed to perfection. Our baristas craft
                      each cup with passion, creating the perfect morning
                      experience.
                    </p>
                    <ul className="space-y-3 text-kauri-dark/90 list-none pl-0">
                      <li>Premium coffee selection</li>
                      <li>Expert baristas</li>
                      <li>Relaxed atmosphere</li>
                      <li>Perfect for meetings & work</li>
                    </ul>
                  </div>
                  <div className="bg-kauri-copper/20 rounded-xl h-64 md:h-80 flex items-center justify-center border border-kauri-copper/40" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Night Content - dark palette */}
            <div
              className={`transition-all duration-500 ${
                activeTab === 'night'
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 absolute translate-y-10 pointer-events-none'
              }`}
            >
              <div className="bg-kauri-grey rounded-2xl p-8 md:p-12 shadow-xl border border-kauri-teal/40">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-1 bg-kauri-teal/20 rounded-xl h-64 md:h-80 flex items-center justify-center border border-kauri-teal/50" aria-hidden="true" />
                  <div className="order-1 md:order-2">
                    <h3 className="font-headline text-3xl md:text-4xl font-bold text-kauri-white mb-4">
                      Split&apos;s Nightlife
                    </h3>
                    <p className="text-lg mb-6 text-kauri-white/80">
                      As darkness falls, Kauri transforms into Split&apos;s most
                      vibrant nightlife destination. Experience world-class DJs,
                      premium cocktails, and an atmosphere that pulses with
                      energy.
                    </p>
                    <ul className="space-y-3 text-kauri-white/90 list-none pl-0">
                      <li>World-class DJs</li>
                      <li>Premium cocktails</li>
                      <li>Electric atmosphere</li>
                      <li>Iconic Split nightlife</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
