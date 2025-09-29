import Image from "next/image";

const Solution = () => {
  return (
    <section className="bg-base-100 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Product Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-apex-blue/20 blur-3xl rounded-full"></div>
              
              {/* Product can placeholder - using energy drink image */}
              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                  <Image
                    src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop"
                    alt="Apex Focus Energy Drink Can"
                    fill
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute top-8 -left-4 bg-apex-blue text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg animate-pulse">
                ✓ No Jitters
              </div>
              <div className="absolute bottom-12 -right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg animate-pulse delay-75">
                ✓ No Crash
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex flex-col gap-6 order-1 lg:order-2">
            <div className="inline-block">
              <span className="text-apex-blue font-semibold text-sm uppercase tracking-wide bg-apex-blue/10 px-4 py-2 rounded-full">
                The Solution
              </span>
            </div>
            
            <h2 className="font-extrabold text-4xl md:text-5xl tracking-tight text-base-content">
              Introducing Apex Focus: Your Clean Path to{" "}
              <span className="text-apex-blue">Sustained Excellence</span>
            </h2>
            
            <p className="text-lg text-base-content/80 leading-relaxed">
              Apex Focus is engineered for the relentless pursuit of your goals. 
              Our scientifically-backed formula delivers a smooth, sustained release 
              of energy and razor-sharp mental clarity, without the jitters, crashes, 
              or unhealthy ingredients you&apos;ve come to expect.
            </p>

            <p className="text-lg text-base-content/80 leading-relaxed">
              It&apos;s the clean, trustworthy edge you need to optimize your performance, 
              conquer your demanding schedule, and be fully present for what truly matters.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <div className="flex items-center gap-2">
                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-base-content/70 font-medium">Clean Ingredients</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-base-content/70 font-medium">Science-Backed</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-base-content/70 font-medium">Sustained Release</span>
              </div>
            </div>

            <div className="mt-4">
              <a
                href="#benefits"
                className="btn btn-primary btn-lg"
              >
                Discover the Benefits
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
