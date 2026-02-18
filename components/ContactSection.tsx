export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-kauri-teal to-kauri-teal text-kauri-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-12">
            Visit Us
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Location */}
            <div className="bg-kauri-dark/30 backdrop-blur-md rounded-xl p-8 border border-kauri-white/10">
              <h3 className="font-headline text-2xl font-bold mb-4 flex items-center">
                <svg
                  className="w-6 h-6 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Location
              </h3>
              <p className="text-kauri-white/90 text-lg">
                Split, Croatia
              </p>
              <p className="text-kauri-white/60 mt-2">
                {/* Address will be added when provided */}
              </p>
            </div>

            {/* Hours */}
            <div className="bg-kauri-dark/30 backdrop-blur-md rounded-xl p-8 border border-kauri-white/10">
              <h3 className="font-headline text-2xl font-bold mb-4 flex items-center">
                <svg
                  className="w-6 h-6 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Hours
              </h3>
              <div className="space-y-2 text-kauri-white/90">
                <p className="flex justify-between">
                  <span>Day (Coffee):</span>
                  <span>Morning - Evening</span>
                </p>
                <p className="flex justify-between">
                  <span>Night (Club):</span>
                  <span>Evening - Late</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
