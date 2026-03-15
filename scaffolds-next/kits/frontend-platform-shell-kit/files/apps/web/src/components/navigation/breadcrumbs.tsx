type Props = {
  items: Array<{ label: string; href?: string }>;
};

export function Breadcrumbs({ items }: Props) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol className="breadcrumbs__list">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="breadcrumbs__item">
            {item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}
            {index < items.length - 1 ? <span className="breadcrumbs__sep">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
