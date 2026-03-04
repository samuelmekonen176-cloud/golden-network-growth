import { Download, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BrandingMaterials() {
  const assets = [
    { title: 'Official Logo Pack', type: 'ZIP/PNG', size: '12MB' },
    { title: 'Social Media Templates', type: 'PSD/CANVA', size: '45MB' },
    { title: 'Brand Guidelines PDF', type: 'PDF', size: '2.4MB' },
    { title: 'Product One-Pagers', type: 'PDF', size: '8.1MB' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold gold-text-gradient">Brand Assets</h2>
        <p className="text-gray-400 text-sm">Download official materials for your business.</p>
      </div>

      <div className="rounded-2xl glass-card overflow-hidden">
        <div className="bg-primary/10 p-4 border-b border-primary/20 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span className="font-bold text-sm">Verified Team Assets</span>
        </div>
        <div className="divide-y divide-white/10">
          {assets.map((asset) => (
            <motion.div 
              key={asset.title}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
              className="p-4 flex items-center justify-between"
            >
              <div>
                <h4 className="font-medium text-sm">{asset.title}</h4>
                <div className="flex gap-2 text-[10px] text-gray-500">
                  <span>{asset.type}</span>
                  <span>•</span>
                  <span>{asset.size}</span>
                </div>
              </div>
              <button className="p-2 rounded-full hover:bg-primary/20 text-primary transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-2xl gold-gradient text-black text-center space-y-3">
        <h3 className="font-bold text-xl">Order Business Cards</h3>
        <p className="text-sm font-medium opacity-80">Premium gold foil cards with your custom QR code.</p>
        <button className="bg-black text-white px-6 py-2 rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-transform flex items-center gap-2 mx-auto">
          Order Now <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}