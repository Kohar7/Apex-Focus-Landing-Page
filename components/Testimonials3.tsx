import Image from "next/image";
import { StaticImageData } from "next/image";
import config from "@/config";

// Dave's transformation story in 3 parts
const list: {
  phase: string;
  name: string;
  title: string;
  text: string;
  img?: string | StaticImageData;
}[] = [
  {
    phase: "Before",
    name: "Dave M.",
    title: "Senior Software Engineer & Triathlete",
    text: "The afternoon slump hit me like a physical blow today. I was staring at a particularly thorny bug in the code, my eyes blurring... My head felt heavy, filled with cotton wool. The mental fog that usually descends by mid-afternoon was already creeping in.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    phase: "During",
    name: "Dave M.",
    title: "Senior Software Engineer & Triathlete",
    text: "It wasn't a sudden jolt... It was more like a slow, steady clearing. The cotton wool in my head began to dissipate... My fingers moved with a newfound fluidity. The code that had seemed like an impenetrable wall just minutes ago now felt... manageable.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    phase: "After",
    name: "Dave M.",
    title: "Senior Software Engineer & Triathlete",
    text: "The bug, that monstrous, stubborn bug, is vanquished... The mental fog that usually descends by mid-afternoon simply… didn't. I was here. Fully here. Not just physically, but mentally and emotionally. I could feel the difference in my presence with my family.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
];

// A single testimonial card showing Dave's transformation journey
const Testimonial = ({ i }: { i: number }) => {
  const testimonial = list[i];

  if (!testimonial) return null;

  const phaseColors = {
    Before: "text-red-500",
    During: "text-yellow-500",
    After: "text-green-500",
  };

  return (
    <li key={i}>
      <figure className="relative max-w-lg h-full p-6 md:p-10 bg-base-200 rounded-2xl max-md:text-sm flex flex-col border-2 border-base-300 hover:border-apex-blue/50 transition-colors">
        {/* Phase badge */}
        <div className="absolute top-4 right-4">
          <span className={`text-xs font-bold uppercase tracking-wide ${phaseColors[testimonial.phase as keyof typeof phaseColors]}`}>
            {testimonial.phase}
          </span>
        </div>
        
        <blockquote className="relative flex-1">
          <p className="text-base-content/80 leading-relaxed italic">
            &quot;{testimonial.text}&quot;
          </p>
        </blockquote>
        <figcaption className="relative flex items-center justify-start gap-4 pt-4 mt-4 md:gap-8 md:pt-8 md:mt-8 border-t border-base-content/5">
          <div className="overflow-hidden rounded-full bg-base-300 shrink-0">
            {testimonial.img ? (
              <Image
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
                src={list[i].img}
                alt={`${list[i].name}'s testimonial for ${config.appName}`}
                width={56}
                height={56}
              />
            ) : (
              <span className="w-12 h-12 md:w-14 md:h-14 rounded-full flex justify-center items-center text-lg font-medium bg-base-300">
                {testimonial.name.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <div className="font-semibold text-base-content">
              {testimonial.name}
            </div>
            <div className="text-sm text-base-content/70">
              {testimonial.title}
            </div>
          </div>
        </figcaption>
      </figure>
    </li>
  );
};

const Testimonials3 = () => {
  return (
    <section id="testimonials" className="bg-base-200">
      <div className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <div className="mb-4">
            <span className="text-apex-blue font-semibold text-sm uppercase tracking-wide bg-apex-blue/10 px-4 py-2 rounded-full">
              Transformation Story
            </span>
          </div>
          <div className="mb-8">
            <h2 className="sm:text-5xl text-4xl font-extrabold text-base-content">
              From Burnout to Breakthrough:{" "}
              <span className="text-apex-blue">Dave&apos;s Story</span>
            </h2>
          </div>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-lg text-base-content/80">
            Follow Dave&apos;s journey from struggling with afternoon slumps and mental fog 
            to achieving sustained focus and peak performance.
          </p>
        </div>

        <ul
          role="list"
          className="flex flex-col items-center lg:flex-row lg:items-stretch gap-6 lg:gap-8"
        >
          {[...Array(3)].map((e, i) => (
            <Testimonial key={i} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials3;
