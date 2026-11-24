// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Leaf, 
  HeartHandshake, 
  Recycle, 
  Eye, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  ArrowRight,
  FlaskConical,
  Globe,
  Droplets,
  Check
} from 'lucide-react';
import { Product } from '../types';
import { useCatalog } from '../CatalogContext';

interface ConvictionsPageProps {
  onBackToHome: () => void;
  onShopClick: () => void;
  onSelectProduct?: (product: Product) => void;
}

export default function ConvictionsPage({ onBackToHome, onShopClick, onSelectProduct }: ConvictionsPageProps) {
  const PRODUCTS = useCatalog();
  const [activeTab, setActiveTab] = useState<string>('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const convictionsList = [
    {
      id: 'swiss-made',
      number: '01',
      title: '100% Swiss Made & Certified Quality',
      subtitle: 'Formulated, tested, and produced exclusively in Geneva & Vaud laboratories.',
      icon: ShieldCheck,
      summary: 'Grangettes Switzerland operates with unyielding Swiss laboratory discipline. From conceptual research to clinical trials and final filling, 100% of our production takes place locally in Switzerland.',
      paragraphs: [
        'Swiss Made is not a marketing slogan for us — it is our heritage and operational law. Every formula is researched, created, dermatologically evaluated, and bottled in state-of-the-art laboratory facilities located in Geneva and Vaud, Switzerland.',
        'By keeping our entire formulation and manufacturing process within Swiss borders, we maintain total oversight over raw ingredient quality, batch purity, and ethical labor standards. Our products adhere to the world’s strictest cosmetic safety standards established by Swiss and European health authorities.'
      ],
      highlights: [
        'Exclusively produced in Geneva & Vaud, Switzerland',
        'Strict adherence to Swiss & European Cosmetic Directives',
        '100% batch traceability and pharmaceutical-grade quality control',
        'Zero offshore white-label manufacturing or third-party outsourcing'
      ]
    },
    {
      id: 'clean-formulation',
      number: '02',
      title: 'Clean Beauty & Zero Controversial Ingredients',
      subtitle: 'Banning 1,500+ substances — 0% parabens, silicones, phenoxyethanol, or mineral oils.',
      icon: Leaf,
      summary: 'We refuse to compromise long-term skin barrier health for temporary sensory illusions. Our Clean Beauty charter bans over 1,500 questionable compounds common in mainstream cosmetics.',
      paragraphs: [
        'Many conventional skincare brands rely on silicones to create an artificial smoothness or phenoxyethanol and parabens for cheap preservation. At Grangettes Switzerland, we formulate exclusively with bio-compatible, skin-mimicking ingredients that respect your skin microbiome.',
        'Our formulas contain 0% parabens, 0% silicones, 0% phenoxyethanol, 0% sulfates, 0% mineral oils, 0% phthalates, 0% PEG, 0% synthetic colorants, and 0% microplastics. Every base is non-comedogenic and pH-balanced to safeguard reactive, sensitive, or post-procedure skin.'
      ],
      highlights: [
        '0% Parabens, Silicones, Sulfates, or Mineral Oils',
        '0% Phenoxyethanol or Endocrine Disruptors',
        'Biomimetic active bases that integrate naturally into the epidermis',
        'Rigorously tested non-comedogenic & hypoallergenic formulas'
      ]
    },
    {
      id: 'vegan-cruelty-free',
      number: '03',
      title: '100% Vegan & Cruelty-Free (PETA Approved)',
      subtitle: 'Certified by PETA and Vegan Society — zero animal components and zero animal testing.',
      icon: HeartHandshake,
      summary: 'Ethics are non-negotiable. Grangettes Switzerland is officially certified Vegan and Cruelty-Free by PETA. No animal testing is ever conducted on our ingredients or finished formulas.',
      paragraphs: [
        'True beauty must be harmless. We believe that modern biotechnology eliminates any need for animal-derived substances or animal experimentation. None of our products contain beeswax, lanolin, carmine, animal collagen, or silk derivatives.',
        'Instead, we leverage high-purity botanical extracts, bio-fermented hyaluronic acid, and plant-derived squalane. Our PETA certification guarantees that no animal testing takes place anywhere in our global supply chain.'
      ],
      highlights: [
        'PETA Cruelty-Free & Vegan Certified',
        '100% plant-based and biotechnology-derived active ingredients',
        'No animal testing at any phase of raw material or product creation',
        'Clean alternatives to beeswax, lanolin, carmine, and animal collagen'
      ]
    },
    {
      id: 'eco-packaging',
      number: '04',
      title: 'Eco-Responsible Airless Packaging & FSC Sustainability',
      subtitle: 'Airless recyclable bottles protecting formulas without excess waste or oxidation.',
      icon: Recycle,
      summary: 'To preserve formula freshness and minimize environmental impact, we utilize 100% recyclable airless containers paired with FSC-certified sustainable paper packaging.',
      paragraphs: [
        'Traditional jar packaging exposes delicate active ingredients to air and bacteria with every use, forcing brands to load formulas with aggressive preservatives. Grangettes Switzerland utilizes precision airless technology that protects active botanical ingredients from oxidation.',
        'This allows us to maintain maximum potency using minimal, ultra-gentle preservative systems. Our outer cartons are sourced exclusively from FSC-certified sustainably managed forests, printed with non-toxic vegetable-based inks, and free of unnecessary plastic wrapping.'
      ],
      highlights: [
        '100% Recyclable airless protection dispensers',
        'Prevents formula oxidation and bacterial contamination',
        'FSC-certified sustainable forest cardboard packaging',
        'Zero unnecessary plastic outer wrappers or non-recyclable foils'
      ]
    },
    {
      id: 'transparency-yuka',
      number: '05',
      title: 'Absolute Transparency & 100/100 Yuka Approved',
      subtitle: 'Rated 100/100 EXCELLENT on Yuka and independent dermatological safety apps.',
      icon: Eye,
      summary: 'We hide nothing behind complex marketing jargon. Every INCI ingredient list is published with clear explanations, earning our entire collection a 100/100 "EXCELLENT" Yuka rating.',
      paragraphs: [
        'Consumers deserve full honesty about what touches their skin. We disclose our full ingredient lists in plain language, detailing the specific scientific origin and purpose of every single component in our formulas.',
        'Because of our uncompromising purity standards, Grangettes Switzerland products consistently score 100/100 "EXCELLENT" on Yuka and independent beauty analysis platforms. You can scan any of our bottles with total peace of mind.'
      ],
      highlights: [
        '100/100 EXCELLENT rating on Yuka & independent safety apps',
        'Full INCI ingredient lists with plain-language explanations',
        'Dermatologist-evaluated for maximal skin tolerance',
        'Complete transparency regarding ingredient concentrations and origins'
      ]
    }
  ];

  const bannedSubstances = [
    {
      category: 'Preservatives',
      banned: 'Parabens & Phenoxyethanol',
      reason: 'Known endocrine disruptors & potential skin sensitizers',
      grangettesAlternative: 'Eco-friendly gentle bio-preservative systems & airless packaging'
    },
    {
      category: 'Texture Agents',
      banned: 'Silicones (Dimethicone, Cyclopentasiloxane)',
      reason: 'Form a non-breathable film, clog pores, and persist in the environment',
      grangettesAlternative: 'Plant-derived Squalane & Bio-Hyaluronic Acid'
    },
    {
      category: 'Surfactants',
      banned: 'Sulfates (SLS, SLES)',
      reason: 'Strip natural skin lipids, causing irritation and barrier degradation',
      grangettesAlternative: 'Coconut-derived mild bio-surfactants'
    },
    {
      category: 'Petrochemicals',
      banned: 'Mineral Oils, Petrolatum, Paraffin',
      reason: 'Occlusive petroleum byproducts with zero nutrient value for the skin',
      grangettesAlternative: 'Organic Jojoba, Almond, and Apricot Kernel Oils'
    },
    {
      category: 'Synthetic Additives',
      banned: 'Phthalates, Synthetic Dyes, Microplastics',
      reason: 'Environmental pollutants associated with hormonal imbalance',
      grangettesAlternative: '100% Natural plant pigments & biodegradable bio-actives'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white pt-24 pb-20">
      
      {/* BREADCRUMB & BACK BUTTON HEADER */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-4 pb-8">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-6">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-medium text-zinc-600 hover:text-zinc-950 transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-zinc-600 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Store</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-sans text-zinc-400">
            <span onClick={onBackToHome} className="hover:text-zinc-700 cursor-pointer">Home</span>
            <span>/</span>
            <span className="text-zinc-900 font-medium">In Regards to Our Convictions</span>
          </div>
        </div>
      </div>

      {/* HERO HERO MANIFESTO SECTION */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-8 sm:py-12">
        <div className="bg-white border border-zinc-200/90 shadow-sm p-8 sm:p-14 lg:p-20 relative overflow-hidden">
          
          <div className="relative z-10 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-800 px-3.5 py-1.5 text-xs font-sans font-semibold tracking-wider uppercase border border-zinc-200/80">
              <Sparkles className="w-3.5 h-3.5 text-zinc-700" />
              GRANGETTES SWITZERLAND CHARTER
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-light tracking-tight text-zinc-950 leading-[1.12]">
              In regards to our convictions...
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-zinc-700 font-sans leading-relaxed pt-2">
              We believe in <strong className="font-semibold text-zinc-900">fewer products and better skin</strong>. No false promises, no controversial chemicals, and no marketing optical illusions. Every single Grangettes Switzerland formula is created with uncompromising Swiss laboratory rigor to restore, protect, and regenerate your natural skin barrier.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-zinc-100">
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 block">100%</span>
                <span className="text-xs text-zinc-500 font-sans uppercase tracking-wider block">Swiss Made</span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 block">1,500+</span>
                <span className="text-xs text-zinc-500 font-sans uppercase tracking-wider block">Banned Chemicals</span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 block">100/100</span>
                <span className="text-xs text-zinc-500 font-sans uppercase tracking-wider block">Yuka Excellent</span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 block">0%</span>
                <span className="text-xs text-zinc-500 font-sans uppercase tracking-wider block">Animal Testing</span>
              </div>
            </div>
          </div>

          {/* Decorative Swiss Water mark element */}
          <div className="absolute right-6 bottom-6 opacity-5 pointer-events-none hidden lg:block">
            <span className="text-[180px] font-sans font-bold tracking-tighter text-zinc-900 leading-none">
              CH
            </span>
          </div>
        </div>
      </section>

      {/* DETAILED CONVICTIONS breakdown */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-10 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 tracking-tight">
            Our 5 Pillars of Swiss Skincare Excellence
          </h2>
          <p className="text-sm text-zinc-600 font-sans">
            Explore the exact commitments that guide every formula, bottle, and test in our Geneva laboratory.
          </p>
        </div>

        {/* 5 Full Conviction Cards */}
        <div className="space-y-10">
          {convictionsList.map((conv) => {
            const Icon = conv.icon;
            return (
              <div 
                key={conv.id}
                id={conv.id}
                className="bg-white border border-zinc-200/90 shadow-sm p-6 sm:p-10 lg:p-12 space-y-8"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-100">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl sm:text-4xl font-sans font-light text-zinc-300">
                      {conv.number}
                    </span>
                    <div className="p-3 bg-zinc-100 text-zinc-900 rounded-none border border-zinc-200">
                      <Icon className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-sans font-medium text-zinc-900 tracking-tight">
                        {conv.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-500 font-sans mt-0.5">
                        {conv.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 border border-emerald-200 shrink-0 self-start sm:self-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Verified Charter
                  </span>
                </div>

                {/* Body Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left 2 Cols: Detailed Narrative */}
                  <div className="lg:col-span-2 space-y-4 text-zinc-700 text-sm sm:text-base font-sans leading-relaxed">
                    <p className="font-medium text-zinc-900 text-base sm:text-lg leading-snug">
                      {conv.summary}
                    </p>
                    {conv.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-zinc-600">
                        {p}
                      </p>
                    ))}
                  </div>

                  {/* Right Col: Highlights Box */}
                  <div className="bg-[#F8F7F4] p-6 border border-zinc-200/80 space-y-4 self-start">
                    <h4 className="text-xs font-sans font-semibold tracking-wider text-zinc-900 uppercase flex items-center gap-2">
                      <Award className="w-4 h-4 text-zinc-700" />
                      Key Commitments
                    </h4>
                    <ul className="space-y-3">
                      {conv.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-800 font-sans leading-snug">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BANNED SUBSTANCES VS CLEAN ALTERNATIVES COMPARISON TABLE */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-12">
        <div className="bg-white border border-zinc-200/90 p-6 sm:p-10 lg:p-12 space-y-8">
          <div className="space-y-2 max-w-3xl">
            <span className="text-xs font-sans font-medium tracking-widest text-zinc-500 uppercase block">
              OUR CLEAN COSMETIC CHARTER
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 tracking-tight">
              What We Exclude vs. What We Use
            </h2>
            <p className="text-sm text-zinc-600 font-sans">
              Compare common industry additives with our high-potency, bio-compatible alternatives.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b-2 border-zinc-900 text-xs font-sans font-semibold tracking-wider text-zinc-900 uppercase">
                  <th className="py-4 px-4 bg-zinc-50 w-1/4">Category</th>
                  <th className="py-4 px-4 bg-red-50/50 text-red-950 w-1/3">Banned Additives</th>
                  <th className="py-4 px-4 bg-emerald-50/50 text-emerald-950 w-1/3">Grangettes Clean Alternative</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-xs sm:text-sm font-sans">
                {bannedSubstances.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50/60 transition-colors">
                    <td className="py-4 px-4 font-medium text-zinc-900 bg-zinc-50/30">
                      {row.category}
                    </td>
                    <td className="py-4 px-4 text-red-900">
                      <div className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-medium block">{row.banned}</strong>
                          <span className="text-[11px] text-zinc-500 block mt-0.5">{row.reason}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-emerald-900 font-medium">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.grangettesAlternative}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SWISS CERTIFICATIONS & BADGES SECTION */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-8">
        <div className="bg-[#00143a] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border border-white/10">
          
          <div className="space-y-3 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
              <ShieldCheck className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h4 className="text-base font-medium tracking-tight">100% Swiss Made</h4>
            <p className="text-xs text-zinc-300 max-w-[200px] leading-relaxed">
              Formulated and produced in Geneva & Vaud laboratories.
            </p>
          </div>

          <div className="space-y-3 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
              <HeartHandshake className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h4 className="text-base font-medium tracking-tight">PETA Cruelty-Free</h4>
            <p className="text-xs text-zinc-300 max-w-[200px] leading-relaxed">
              Certified Vegan and never tested on animals.
            </p>
          </div>

          <div className="space-y-3 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
              <Award className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h4 className="text-base font-medium tracking-tight">100/100 Yuka Approved</h4>
            <p className="text-xs text-zinc-300 max-w-[200px] leading-relaxed">
              Rated EXCELLENT on independent safety databases.
            </p>
          </div>

          <div className="space-y-3 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
              <Recycle className="w-6 h-6 stroke-[1.8]" />
            </div>
            <h4 className="text-base font-medium tracking-tight">FSC Airless Packaging</h4>
            <p className="text-xs text-zinc-300 max-w-[200px] leading-relaxed">
              100% recyclable bottles & sustainable paper cartons.
            </p>
          </div>

        </div>
      </section>

      {/* FEATURED PRODUCTS CAROUSEL / CTA TO STORE */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-12">
        <div className="bg-white border border-zinc-200/90 p-8 sm:p-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-sans font-medium tracking-widest text-zinc-500 uppercase block mb-1">
                EXPERIENCE SWISS PURITY
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-light text-zinc-900 tracking-tight">
                Our Clean Skincare Collection
              </h2>
            </div>
            <button
              onClick={onShopClick}
              className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-6 py-3.5 text-xs font-sans font-medium uppercase tracking-wider transition-all duration-300 cursor-pointer self-start sm:self-auto"
            >
              <span>Explore All Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {PRODUCTS.slice(0, 4).map((product) => (
              <div 
                key={product.id}
                onClick={() => {
                  if (onSelectProduct) onSelectProduct(product);
                }}
                className="group border border-zinc-200/80 p-4 bg-white hover:border-zinc-900 transition-all cursor-pointer space-y-3 flex flex-col justify-between"
              >
                <div className="aspect-[4/5] bg-zinc-100 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 text-zinc-900 text-[10px] font-mono px-2 py-0.5 border border-zinc-200">
                    Yuka 100/100
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">
                    {product.brandName}
                  </span>
                  <h4 className="font-sans font-medium text-sm text-zinc-900 group-hover:text-zinc-600 transition-colors line-clamp-1">
                    {product.name}
                  </h4>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-mono font-medium text-zinc-900">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-[11px] text-emerald-700 font-sans font-medium">
                      100% Clean
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
