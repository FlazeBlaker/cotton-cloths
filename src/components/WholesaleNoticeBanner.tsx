import { AlertTriangle } from 'lucide-react';

export default function WholesaleNoticeBanner() {
  return (
    <div className="bg-premium-gold/10 border-b border-premium-gold/20">
      <div className="max-w-6xl mx-auto px-6 py-2">
        <div className="flex items-center justify-center">
          <AlertTriangle size={14} className="text-premium-gold mr-2 flex-shrink-0" />
          <p className="text-xs md:text-sm text-premium-text font-light text-center">
            <strong>Wholesale Only</strong> | Retail Available In-Store
          </p>
        </div>
      </div>
    </div>
  );
}
