const PainPoint = ({ icon, text }: { icon: string; text: string }) => {
  return (
    <div className="flex items-start gap-4 p-6 bg-gray-800/50 rounded-xl backdrop-blur-sm border border-gray-700/50 hover:border-apex-blue/50 transition-colors">
      <div className="flex-shrink-0 text-3xl">{icon}</div>
      <p className="text-gray-300 leading-relaxed">{text}</p>
    </div>
  );
};

// Problem Agitation: Directly addresses Dave Miller's pain points from the specs
// Validates his experience with afternoon slumps, mental fog, and existing energy solution failures
const Problem = () => {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-apex-navy text-apex-white">
      <div className="max-w-5xl mx-auto px-8 py-20 md:py-32">
        <div className="text-center mb-16">
          <h2 className="font-extrabold text-4xl md:text-5xl tracking-tight mb-6">
            Tired of Running on Fumes?
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            You push hard, constantly juggling demanding work, rigorous training, and family life. 
            But something&apos;s holding you back...
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <PainPoint 
            icon="🧱" 
            text="The afternoon slump hits like a wall. The mental fog descends, focus evaporates, and you're left staring at your screen, unable to think clearly."
          />
          <PainPoint 
            icon="☕" 
            text="You're tired of the jitters and crashes from coffee. Another cup just makes your hands shake and your heart race, without the clarity you need."
          />
          <PainPoint 
            icon="🍬" 
            text="Sugary 'energy' drinks leave you more drained than before. The spike is short-lived, and the crash is brutal. You know there's a better way."
          />
          <PainPoint 
            icon="💔" 
            text="The guilt of not being fully present for your loved ones weighs heavy. You're physically there, but mentally checked out, running on empty."
          />
        </div>

        <div className="text-center">
          <p className="text-lg text-gray-400 italic max-w-2xl mx-auto">
            You know there&apos;s a better way to sustain your peak performance. 
            You just haven&apos;t found it... until now.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;
