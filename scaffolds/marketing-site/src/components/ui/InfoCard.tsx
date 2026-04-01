interface InfoCardProps {
  title: string;
  value: string | number;
  className?: string;
}

export default function InfoCard({ title, value, className = '' }: InfoCardProps) {
  return (
    <div className={`bg-gray-50 rounded-lg p-4 ${className}`}>
      <h3 className="text-sm font-format-grotesk-fett text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 font-format-grotesk">{value}</p>
    </div>
  );
}
