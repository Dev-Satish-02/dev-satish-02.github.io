// Styling lives in `.prose` and `.pb-*` (index.css); these only add structure.

// photo beside the opening text on desktop, stacked and centred on a phone
function Hero({ src, alt = '', caption, children }) {
  return (
    <div className="pb-hero">
      <div className="pb-hero-text">{children}</div>
      <figure className="pb-fig">
        <img src={src} alt={alt} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  );
}

// a row of big numbers
function Stats({ items = [] }) {
  return (
    <div className="pb-stats">
      {items.map((s) => (
        <div key={s.label} className="pb-stat">
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// laptop → VPN → phone → server
function Hop({ nodes = [] }) {
  return (
    <div className="pb-hop">
      {nodes.map((n, i) => (
        <div key={n.title} className="pb-hop-item">
          {i > 0 && (
            <span className="pb-hop-link" aria-hidden="true">
              <i>{n.via}</i>
            </span>
          )}
          <div className={`pb-hop-node${n.star ? ' is-star' : ''}`}>
            <span className="pb-hop-emoji" aria-hidden="true">{n.emoji}</span>
            <strong>{n.title}</strong>
            <small>{n.sub}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

function Cards({ items = [], numbered = false }) {
  return (
    <div className="pb-cards">
      {items.map((c, i) => (
        <div key={c.title} className="pb-card">
          <span className="pb-card-icon" aria-hidden="true">{numbered ? i + 1 : c.icon}</span>
          <strong>{c.title}</strong>
          <p>{c.text}</p>
        </div>
      ))}
    </div>
  );
}

// "went wrong → turned out to be"
function Mishaps({ items = [] }) {
  return (
    <ul className="pb-mishaps">
      {items.map((m) => (
        <li key={m.bug}>
          <span className="pb-bug">{m.bug}</span>
          <span className="pb-fix">{m.fix}</span>
        </li>
      ))}
    </ul>
  );
}

export default {
  Hero,
  Stats,
  Hop,
  Cards,
  Mishaps,
  table: (props) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
  a: ({ href = '', ...props }) =>
    href.startsWith('http') ? <a href={href} target="_blank" rel="noreferrer" {...props} /> : <a href={href} {...props} />,
};
