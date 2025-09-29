interface BenefitProps {
  icon: JSX.Element;
  title: string;
  description: string;
}

const benefits: BenefitProps[] = [
  {
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Sustained Energy. No Crash.",
    description: "Power through long workdays and intense training sessions without the dreaded energy dip. Smooth, consistent fuel for your ambition.",
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Laser-Sharp Mental Clarity.",
    description: "Cut through mental fog and achieve deep work. Enhance focus, problem-solving, and decision-making for peak cognitive performance.",
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Clean & Trusted Formula.",
    description: "Zero artificial ingredients, excessive sugar, or unwanted side effects. Backed by science, designed for your health.",
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Reclaim Your Time & Presence.",
    description: "With sustained energy and focus, you'll optimize your productivity, leaving more quality time for family, hobbies, and what truly matters.",
  },
];

const BenefitCard = ({ icon, title, description }: BenefitProps) => {
  return (
    <div className="flex flex-col items-center text-center p-8 bg-base-200 rounded-2xl hover:shadow-xl transition-shadow border border-base-300 hover:border-apex-blue/50">
      <div className="text-apex-blue mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-xl mb-3 text-base-content">
        {title}
      </h3>
      <p className="text-base-content/70 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const ValueProposition = () => {
  return (
    <section id="benefits" className="bg-base-100 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="font-extrabold text-4xl md:text-5xl tracking-tight mb-6 text-base-content">
            Why Apex Focus is Your{" "}
            <span className="text-apex-blue">Unfair Advantage</span>
          </h2>
          <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
            Designed for high-performers who refuse to compromise on quality, 
            health, or results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-apex-blue/10 text-apex-blue px-6 py-3 rounded-full font-semibold">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Trusted by high-performers worldwide
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
