import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-apex-navy via-slate-900 to-apex-navy overflow-hidden">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,123,255,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col gap-8 text-center lg:text-left">
            <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-apex-white leading-tight">
              Reclaim Your Edge.{" "}
              <span className="text-apex-blue">Conquer Your Day.</span>
              <br />
              Unlock Unwavering Focus.{" "}
              <span className="text-apex-blue">Sustain Your Peak.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Apex Focus delivers clean, sustained energy and razor-sharp mental 
              clarity, so you can excel in every facet of your demanding life – 
              without the crash. Experience the transformation from constant fatigue 
              to effortless productivity, just like Dave did.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#cta"
                className="btn btn-primary btn-lg text-lg px-8 hover:scale-105 transition-transform"
              >
                Start Your Transformation Today
              </a>
              <p className="text-sm text-gray-400 self-center">
                No credit card required
              </p>
            </div>
          </div>

          {/* Right: Before/After Transformation Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Split image concept - using a single image with overlay text for now */}
              <div className="relative aspect-square">
                <Image
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
                  alt="Professional achieving peak performance with Apex Focus"
                  className="object-cover"
                  fill
                  priority={true}
                />
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-apex-navy/60 to-transparent"></div>
                
                {/* Transformation badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-apex-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Before</p>
                      <p className="text-sm text-gray-700">Drained & Foggy</p>
                    </div>
                    <div className="flex-shrink-0">
                      <svg className="w-8 h-8 text-apex-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-xs text-apex-blue font-semibold uppercase tracking-wide">After</p>
                      <p className="text-sm font-semibold text-apex-navy">Energized & Focused</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating product can image */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 lg:w-40 lg:h-40 animate-pulse">
              <div className="relative w-full h-full rounded-full bg-apex-blue/20 backdrop-blur-sm flex items-center justify-center shadow-xl">
                <div className="text-4xl lg:text-5xl">⚡</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
