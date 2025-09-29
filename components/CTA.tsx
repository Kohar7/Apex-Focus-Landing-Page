import Image from "next/image";

const CTA = () => {
  return (
    <section id="cta" className="relative hero overflow-hidden min-h-[70vh] bg-gradient-to-br from-apex-navy via-slate-900 to-apex-navy">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,123,255,0.15),transparent_50%)]"></div>
      </div>
      
      <div className="relative hero-content text-center text-apex-white p-8 z-10">
        <div className="flex flex-col items-center max-w-3xl p-8 md:p-0">
          <div className="mb-6">
            <span className="text-apex-blue font-semibold text-sm uppercase tracking-wide bg-apex-blue/10 px-4 py-2 rounded-full">
              Ready to Transform?
            </span>
          </div>
          
          <h2 className="font-extrabold text-4xl md:text-6xl tracking-tight mb-8 md:mb-12">
            Experience Your Own{" "}
            <span className="text-apex-blue">Transformation</span>
          </h2>
          
          <p className="text-xl md:text-2xl opacity-90 mb-12 md:mb-16 leading-relaxed">
            Join thousands of high-performers who have reclaimed their edge. 
            Start your journey to sustained excellence today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a href="#" className="btn btn-primary btn-lg text-lg px-8 hover:scale-105 transition-transform">
              Try Apex Focus Today
            </a>
            <p className="text-sm text-gray-400">
              No credit card required • Cancel anytime
            </p>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 grid grid-cols-3 gap-8 w-full max-w-2xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-apex-blue mb-2">10K+</div>
              <div className="text-sm text-gray-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-apex-blue mb-2">4.9★</div>
              <div className="text-sm text-gray-400">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-apex-blue mb-2">100%</div>
              <div className="text-sm text-gray-400">Natural Formula</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
