export default function Stars({ value = 5 }: { value?: number }) {
  return (
    <span className="text-amber-500" aria-label={`${value} نجوم`}>
      {"★".repeat(value)}{" "}
      <span className="text-gray-300">{"★".repeat(Math.max(0, 5 - value))}</span>
    </span>
  );
}
