"use client";

import { useState } from "react";

interface IngredientProps {
  name: string;
  benefit: string;
}

const ingredients: IngredientProps[] = [
  {
    name: "L-Theanine",
    benefit: "Promotes calm focus and reduces anxiety without drowsiness",
  },
  {
    name: "Rhodiola Rosea",
    benefit: "Adaptogen that helps your body adapt to stress and fatigue",
  },
  {
    name: "Natural Caffeine",
    benefit: "Smooth, sustained energy from natural sources",
  },
  {
    name: "B-Vitamin Complex",
    benefit: "Supports energy metabolism and cognitive function",
  },
];

const EnergyCurveChart = () => {
  return (
    <div className="bg-gradient-to-br from-apex-navy to-slate-900 rounded-2xl p-8 text-apex-white">
      <h3 className="font-bold text-xl mb-6 text-center">Energy Level Over Time</h3>
      
      {/* Simple SVG chart visualization */}
      <div className="relative h-64">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Grid lines */}
          <line x1="0" y1="180" x2="400" y2="180" stroke="#374151" strokeWidth="1" />
          <line x1="0" y1="140" x2="400" y2="140" stroke="#374151" strokeWidth="1" strokeDasharray="4" />
          <line x1="0" y1="100" x2="400" y2="100" stroke="#374151" strokeWidth="1" strokeDasharray="4" />
          <line x1="0" y1="60" x2="400" y2="60" stroke="#374151" strokeWidth="1" strokeDasharray="4" />
          
          {/* Coffee/Energy Drink curve (spike and crash) */}
          <path
            d="M 0 180 Q 50 20, 100 40 Q 150 60, 200 120 Q 250 160, 300 170 L 400 175"
            fill="none"
            stroke="#EF4444"
            strokeWidth="3"
            opacity="0.7"
          />
          
          {/* Apex Focus curve (sustained) */}
          <path
            d="M 0 180 Q 80 100, 160 80 L 240 80 Q 320 80, 400 85"
            fill="none"
            stroke="#007BFF"
            strokeWidth="3"
          />
          
          {/* Labels */}
          <text x="10" y="15" fill="#EF4444" fontSize="12" fontWeight="bold">
            Coffee/Energy Drinks
          </text>
          <text x="10" y="35" fill="#007BFF" fontSize="12" fontWeight="bold">
            Apex Focus
          </text>
        </svg>
        
        {/* Time labels */}
        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>0h</span>
          <span>2h</span>
          <span>4h</span>
          <span>6h</span>
          <span>8h</span>
        </div>
      </div>
      
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span>Quick spike, harsh crash</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-apex-blue rounded-full"></div>
          <span>Smooth, sustained energy</span>
        </div>
      </div>
    </div>
  );
};

const IngredientCard = ({ name, benefit }: IngredientProps) => {
  return (
    <div className="flex items-start gap-4 p-4 bg-base-200 rounded-xl border border-base-300 hover:border-apex-blue/50 transition-colors">
      <div className="flex-shrink-0 w-10 h-10 bg-apex-blue/10 rounded-full flex items-center justify-center">
        <svg className="w-5 h-5 text-apex-blue" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-base-content mb-1">{name}</h4>
        <p className="text-sm text-base-content/70">{benefit}</p>
      </div>
    </div>
  );
};

const ProductShowcase = () => {
  const [activeTab, setActiveTab] = useState<"ingredients" | "chart">("chart");

  return (
    <section id="science" className="bg-base-100 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-apex-blue font-semibold text-sm uppercase tracking-wide bg-apex-blue/10 px-4 py-2 rounded-full">
              Science-Backed Formula
            </span>
          </div>
          <h2 className="font-extrabold text-4xl md:text-5xl tracking-tight mb-6 text-base-content">
            The Science of{" "}
            <span className="text-apex-blue">Sustained Excellence</span>
          </h2>
          <p className="text-xl text-base-content/70 max-w-3xl mx-auto leading-relaxed">
            Apex Focus is formulated with a synergistic blend of natural nootropics 
            and adaptogens, carefully selected for their proven ability to enhance 
            cognitive function and physical endurance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Tabs and Content */}
          <div>
            {/* Tab buttons */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab("chart")}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                  activeTab === "chart"
                    ? "bg-apex-blue text-white"
                    : "bg-base-200 text-base-content hover:bg-base-300"
                }`}
              >
                Energy Curve
              </button>
              <button
                onClick={() => setActiveTab("ingredients")}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                  activeTab === "ingredients"
                    ? "bg-apex-blue text-white"
                    : "bg-base-200 text-base-content hover:bg-base-300"
                }`}
              >
                Key Ingredients
              </button>
            </div>

            {/* Tab content */}
            {activeTab === "chart" ? (
              <EnergyCurveChart />
            ) : (
              <div className="space-y-4">
                {ingredients.map((ingredient, index) => (
                  <IngredientCard
                    key={index}
                    name={ingredient.name}
                    benefit={ingredient.benefit}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right: Additional info */}
          <div className="flex flex-col gap-8">
            <div className="bg-gradient-to-br from-apex-blue/10 to-transparent p-8 rounded-2xl border border-apex-blue/20">
              <h3 className="font-bold text-2xl mb-4 text-base-content">
                Why It Works
              </h3>
              <p className="text-base-content/80 leading-relaxed mb-4">
                Ingredients like L-Theanine provide calm focus, Rhodiola Rosea helps 
                your body adapt to stress, and our precise blend of natural caffeine 
                sources work in harmony to provide a balanced, sustained lift.
              </p>
              <p className="text-base-content/80 leading-relaxed">
                We prioritize bioavailability and purity, ensuring every sip contributes 
                to your peak performance without compromise.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-base-200 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-apex-blue mb-2">8+</div>
                <div className="text-sm text-base-content/70">Hours of Focus</div>
              </div>
              <div className="bg-base-200 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-apex-blue mb-2">0</div>
                <div className="text-sm text-base-content/70">Artificial Ingredients</div>
              </div>
              <div className="bg-base-200 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-apex-blue mb-2">100%</div>
                <div className="text-sm text-base-content/70">Natural Sources</div>
              </div>
              <div className="bg-base-200 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-apex-blue mb-2">∞</div>
                <div className="text-sm text-base-content/70">No Crash</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
