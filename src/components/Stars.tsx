// components/Stars.tsx
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

type Props = {
  value?: number; // يدعم 0.5
  ariaLabel?: string;
  className?: string;
};

export default function Stars({ value = 5, ariaLabel, className = "" }: Props) {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div
      className={`flex items-center ${className}`}
      aria-label={ariaLabel ?? `تقييم ${value.toFixed(1)} من 5`}
      lang="ar"
    >
      {Array.from({ length: full }).map((_, i) => (
        <FaStar key={`f-${i}`} className="text-amber-400" aria-hidden />
      ))}
      {half && <FaStarHalfAlt className="text-amber-400" aria-hidden />}
      {Array.from({ length: empty }).map((_, i) => (
        <FaRegStar key={`e-${i}`} className="text-gray-300" aria-hidden />
      ))}
    </div>
  );
}
