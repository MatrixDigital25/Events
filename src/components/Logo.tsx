export default function Logo({ className = "w-24", light = false }: { className?: string, light?: boolean }) {
  const textColor = light ? "text-white" : "text-[#222E5C]";
  
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mb-1 md:mb-1.5">
        <clipPath id="circleClip">
          <circle cx="50" cy="50" r="50" />
        </clipPath>
        <g clipPath="url(#circleClip)">
          <rect width="100" height="100" fill={light ? "#ffffff" : "#222E5C"} />
          <path 
            d="M 22 100 L 22 45 Q 22 25 36 25 Q 50 25 50 45 L 50 100 M 50 100 L 50 45 Q 50 25 64 25 Q 78 25 78 45 L 78 100" 
            stroke={light ? "#222E5C" : "#23B5D3"} 
            strokeWidth="22" 
            fill="none" 
          />
        </g>
      </svg>
      <div className="flex flex-col items-center leading-none">
        <span className={`${textColor} font-semibold text-base sm:text-lg md:text-xl tracking-[0.15em] uppercase`}>Matrix</span>
        <span className={`${textColor} font-light text-[0.5rem] sm:text-[0.6rem] tracking-[0.3em] uppercase mt-0.5 md:mt-1`}>Events</span>
      </div>
    </div>
  );
}
