interface TagsListProps {
  tags: string[];
  className?: string;
}

export default function TagsList({ tags, className = '' }: TagsListProps) {
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag: string, index: number) => (
        <span
          key={index}
          className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full font-format-grotesk"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
