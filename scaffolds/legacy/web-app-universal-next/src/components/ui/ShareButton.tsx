'use client';

import { ShareIcon } from '@heroicons/react/24/outline';

interface ShareButtonProps {
  title: string;
  text: string;
  url: string;
  className?: string;
  children?: React.ReactNode;
}

export default function ShareButton({ title, text, url, className = '', children }: ShareButtonProps) {
  const sharePost = () => {
    if (navigator.share) {
      navigator.share({
        title,
        text,
        url,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <button
      onClick={sharePost}
      className={className}
    >
      {children || (
        <>
          <ShareIcon className="h-4 w-4 mr-2" />
          Share
        </>
      )}
    </button>
  );
}
