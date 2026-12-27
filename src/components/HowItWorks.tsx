import React from 'react';
import { MousePointerClick, UploadCloud, FileCheck2, Flame, PackageCheck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Choose Your Product',
      desc: 'Select from ready-to-buy items or pick your preferred custom engraving category.',
      icon: <MousePointerClick size={24} className="text-[#3a1d13]" />,
    },
    {
      num: '02',
      title: 'Upload Your Photo or Design',
      desc: 'Upload your photograph, company logo, or vector design directly through our website.',
      icon: <UploadCloud size={24} className="text-[#3a1d13]" />,
    },
    {
      num: '03',
      title: 'Approve Preview & Quote',
      desc: 'Our expert designers send you a digital preview and final quotation for your approval.',
      icon: <FileCheck2 size={24} className="text-[#3a1d13]" />,
    },
    {
      num: '04',
      title: 'Precision Laser Engraving',
      desc: 'Once approved, we engrave your product using state-of-the-art laser technology.',
      icon: <Flame size={24} className="text-[#3a1d13]" />,
    },
    {
      num: '05',
      title: 'Receive Your Order',
      desc: 'Securely packed and delivered across India, or opt for 4-hour express pickup in Solapur.',
      icon: <PackageCheck size={24} className="text-[#3a1d13]" />,
    },
  ];

  return (
    <section className="py-20 px-6 bg-[#f5efe6]/50">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#8c6d4f] font-semibold">Simple & Transparent Process</span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#2c1810]">How Woodmonk Works</h2>
          <p className="text-sm text-[#5c3a21] max-w-xl mx-auto">Choose → Upload → Approve → Engrave → Deliver</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((s, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#e6dcce] shadow-sm space-y-4 relative">
              <span className="text-3xl font-serif font-bold text-[#8c6d4f]/30 absolute top-4 right-4">{s.num}</span>
              <div className="w-12 h-12 rounded-xl bg-[#f5efe6] flex items-center justify-center">
                {s.icon}
              </div>
              <h3 className="text-base font-serif font-bold text-[#2c1810]">{s.title}</h3>
              <p className="text-xs text-[#6e5038] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
