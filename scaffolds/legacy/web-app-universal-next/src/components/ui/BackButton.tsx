import Link from 'next/link';

interface BackButtonProps {
  href: string;
  className?: string;
}

export default function BackButton({ href, className = '' }: BackButtonProps) {
  return (
    <Link 
      href={href}
      className={`text-primary-hover ${className}`}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    </Link>
  );
}
