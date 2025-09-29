"use client";

import { useRef, useState } from "react";
import type { JSX } from "react";

// <FAQ> component is a lsit of <Item> component
// Just import the FAQ & add your FAQ content to the const faqList arrayy below.

interface FAQItemProps {
  question: string;
  answer: JSX.Element;
}

const faqList: FAQItemProps[] = [
  {
    question: "Will Apex Focus cause jitters or a crash?",
    answer: (
      <p>
        No. Apex Focus is formulated for sustained energy and mental clarity, 
        providing a smooth lift without the typical jitters or sudden crash 
        associated with other energy products. Our blend of natural ingredients 
        works synergistically to deliver consistent, long-lasting energy.
      </p>
    ),
  },
  {
    question: "What are the key ingredients?",
    answer: (
      <div className="space-y-2 leading-relaxed">
        <p>
          Apex Focus contains a precise blend of natural nootropics and adaptogens, 
          including:
        </p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>L-Theanine</strong> for calm focus</li>
          <li><strong>Rhodiola Rosea</strong> for stress adaptation</li>
          <li><strong>Natural caffeine sources</strong> for sustained energy</li>
          <li><strong>B-Vitamin Complex</strong> for cognitive support</li>
        </ul>
        <p>All selected for their synergistic benefits and backed by science.</p>
      </div>
    ),
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: (
      <p>
        Yes, you can manage or cancel your subscription at any time through your 
        account settings, with no hidden fees or commitments. We believe in making 
        it easy for you to try Apex Focus risk-free.
      </p>
    ),
  },
  {
    question: "How long does it take to feel the effects?",
    answer: (
      <p>
        Most users report feeling a noticeable difference within 30-45 minutes of 
        consumption. Unlike coffee or energy drinks that spike quickly, Apex Focus 
        provides a gradual, sustained lift that lasts for hours without the crash.
      </p>
    ),
  },
  {
    question: "Is Apex Focus safe for daily use?",
    answer: (
      <p>
        Yes! Apex Focus is designed for daily use by high-performers. All ingredients 
        are natural, scientifically-backed, and carefully dosed for optimal safety and 
        effectiveness. However, if you have any medical conditions or concerns, we 
        recommend consulting with your healthcare provider.
      </p>
    ),
  },
];

const FaqItem = ({ item }: { item: FAQItemProps }) => {
  const accordion = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li>
      <button
        className="relative flex gap-2 items-center w-full py-5 text-base font-semibold text-left border-t md:text-lg border-base-content/10"
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }}
        aria-expanded={isOpen}
      >
        <span
          className={`flex-1 text-base-content ${isOpen ? "text-primary" : ""}`}
        >
          {item?.question}
        </span>
        <svg
          className={`flex-shrink-0 w-4 h-4 ml-auto fill-current`}
          viewBox="0 0 16 16"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            y="7"
            width="16"
            height="2"
            rx="1"
            className={`transform origin-center transition duration-200 ease-out ${
              isOpen && "rotate-180"
            }`}
          />
          <rect
            y="7"
            width="16"
            height="2"
            rx="1"
            className={`transform origin-center rotate-90 transition duration-200 ease-out ${
              isOpen && "rotate-180 hidden"
            }`}
          />
        </svg>
      </button>

      <div
        ref={accordion}
        className={`transition-all duration-300 ease-in-out opacity-80 overflow-hidden`}
        style={
          isOpen
            ? { maxHeight: accordion?.current?.scrollHeight, opacity: 1 }
            : { maxHeight: 0, opacity: 0 }
        }
      >
        <div className="pb-5 leading-relaxed">{item?.answer}</div>
      </div>
    </li>
  );
};

const FAQ = () => {
  return (
    <section className="bg-base-200" id="faq">
      <div className="py-24 px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        <div className="flex flex-col text-left basis-1/2">
          <p className="inline-block font-semibold text-primary mb-4">FAQ</p>
          <p className="sm:text-4xl text-3xl font-extrabold text-base-content">
            Frequently Asked Questions
          </p>
        </div>

        <ul className="basis-1/2">
          {faqList.map((item, i) => (
            <FaqItem key={i} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FAQ;
