interface PromoCardProps {
  type: 'discount' | 'free';
  title: string;
  description: string;
}

export function PromoCard({ type, title, description }: PromoCardProps) {
  const bgColor = type === 'discount' ? 'bg-[#8B1538]' : 'bg-emerald-600';
  
  return (
    <div className={`${bgColor} rounded-xl p-6 text-white shadow-lg min-w-[280px]`}>
      <div className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full mb-3">
        {type === 'discount' ? 'PROMO' : 'HEMAT'}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-white/90">{description}</p>
    </div>
  );
}
