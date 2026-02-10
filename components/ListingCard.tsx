import React from 'react';
import { 
  MapPin, Clock, Flag, Navigation, 
  CheckCircle2, AlertTriangle, CalendarDays
} from 'lucide-react';
import { SehriSpot } from '../types';
import { IslamicPattern } from './Pattern';

interface ListingCardProps {
  data: SehriSpot;
}

export const ListingCard: React.FC<ListingCardProps> = ({ data }) => {
  
  // Helper for Report/Verify Link (WhatsApp)
  const handleReportClick = () => {
    const message = `Assalamu Alaikum, I want to report an issue or update details for ${data.name}, ${data.area}.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Helper for Maps Link
  const handleDirectionsClick = () => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(data.address)}`, '_blank');
  };

  const isCurrentYear = data.lastVerified.includes('2026');

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-100 hover:shadow-xl hover:border-gold/50 hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden h-full flex flex-col">
      
      {/* Background Pattern for Card - Using distinct geometric-star variant */}
      <IslamicPattern opacity={0.03} variant="geometric-star" className="text-gold" />

      {/* Decorative top border */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${data.verified ? 'bg-primary' : 'bg-orange-400/80'} z-10`} />

      {/* Content Wrapper for Flex Growth */}
      <div className="flex-1 relative z-10">
        {/* Header Row: Title & Verification */}
        <div className="flex justify-between items-start mb-3 mt-2">
          <div className="flex-1 pr-3">
            <h3 className="text-xl font-brand font-bold text-primary-dark uppercase tracking-wide leading-tight">
              {data.name}
            </h3>
          </div>
        </div>

        {/* Location Row & Badge */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center text-gray-500 gap-1.5 pt-1">
            <MapPin size={16} className="stroke-[2] text-gold" />
            <span className="text-sm font-semibold text-gray-600 tracking-tight">{data.area}</span>
          </div>
          
          <div className="flex flex-col items-end gap-1.5">
            {/* Verification Badge */}
            {data.verified ? (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-wider shadow-sm border border-green-100 backdrop-blur-sm">
                <CheckCircle2 size={12} className="stroke-[3]" />
                Verified
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-[10px] font-bold uppercase tracking-wider shadow-sm border border-orange-100 backdrop-blur-sm">
                <AlertTriangle size={12} className="stroke-[3]" />
                Unverified
              </div>
            )}
            
            {/* Last Verified Date */}
            <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${isCurrentYear ? 'text-primary/70' : 'text-stone-400'}`}>
              <CalendarDays size={10} className={isCurrentYear ? 'text-gold-bright' : 'text-stone-300'} />
              <span>
                {isCurrentYear ? 'Verified 2026' : `Verified ${data.lastVerified.includes('2025') ? '2025' : data.lastVerified}`}
              </span>
            </div>
          </div>
        </div>

        {/* Distribution Time Box (Full Width) */}
        <div className="bg-[#faf8f3]/80 backdrop-blur-sm rounded-2xl p-5 flex items-center gap-5 border border-[#efe9dc] mb-6 relative overflow-hidden">
          {/* Subtle background element */}
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-gold/10 rounded-full blur-2xl"></div>
          
          <div className="w-12 h-12 rounded-full bg-white border border-gold/20 flex items-center justify-center shrink-0 shadow-sm text-primary">
              <Clock size={22} className="stroke-[2]" />
          </div>
          <div className="flex flex-col relative z-10">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-0.5">Distribution Time</span>
            <span className="text-xl font-brand font-bold text-primary-dark tabular-nums tracking-tight">{data.timing}</span>
          </div>
        </div>

        {/* Special Notes Section */}
        {data.specialNotes && (
          <div className="mb-6 bg-stone-50/50 rounded-xl p-3 border border-stone-100">
             <p className="text-sm text-stone-600 leading-relaxed">
               <span className="text-gold-bright font-bold uppercase tracking-wider text-xs mr-2">Note:</span>
               {data.specialNotes}
             </p>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-gray-100 mb-5 relative z-10"></div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-3 relative z-10">
        <button 
          onClick={handleReportClick}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 hover:border-red-100 border border-transparent transition-all duration-200 text-sm font-bold active:scale-95 group/btn bg-white shadow-sm"
        >
          <Flag size={18} className="group-hover/btn:fill-current" />
          <span>Report</span>
        </button>
        
        <button 
          onClick={handleDirectionsClick}
          className="flex-[1.5] flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-white hover:bg-primary-dark transition-all duration-200 text-sm font-bold shadow-lg shadow-primary/20 active:scale-95 ring-2 ring-offset-2 ring-transparent hover:ring-primary/50"
        >
          <Navigation size={18} className="fill-current" />
          <span>Get Directions</span>
        </button>
      </div>
    </div>
  );
};