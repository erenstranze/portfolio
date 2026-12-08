type MarqueeProps = {
  items: string[];
  className?: string;
  ariaLabel?: string;
};

function Group({ items, hidden = false }: { items: string[]; hidden?: boolean }) {
  return (
    <div className="marquee-track" aria-hidden={hidden ? "true" : undefined}>
      {items.map((item, index) => (
        <span className="marquee-item" key={`${item}-${index}`}>
          <b aria-hidden="true">✳</b>
          {item}
        </span>
      ))}
    </div>
  );
}

export function Marquee({ items, className, ariaLabel }: MarqueeProps) {
  return (
    <div
      className={`marquee ${className ?? ""}`}
      role={ariaLabel ? "group" : undefined}
      aria-label={ariaLabel}
    >
      <Group items={items} />
      <Group items={items} hidden />
    </div>
  );
}


