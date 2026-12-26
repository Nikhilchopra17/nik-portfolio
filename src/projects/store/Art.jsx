// Simple drawings, so the store never shows a broken image
const shapes = {
  CPU: <><rect x="30" y="20" width="60" height="60" rx="6" /><rect x="45" y="35" width="30" height="30" /><path d="M40 20V8M60 20V8M80 20V8M40 92V80M60 92V80M80 92V80M30 30H18M30 50H18M30 70H18M102 30H90M102 50H90M102 70H90" /></>,
  GPU: <><rect x="10" y="28" width="100" height="44" rx="6" /><circle cx="40" cy="50" r="15" /><circle cx="80" cy="50" r="15" /><path d="M20 72v12h50V72" /></>,
  RAM: <><rect x="10" y="35" width="100" height="30" rx="3" /><path d="M20 43h15v14H20zM45 43h15v14H45zM70 43h15v14H70zM15 65v8M30 65v8M45 65v8M60 65v8M75 65v8M90 65v8" /></>,
  Storage: <><rect x="10" y="36" width="100" height="28" rx="4" /><rect x="25" y="42" width="30" height="16" /><rect x="65" y="42" width="30" height="16" /></>,
  Accessories: <><rect x="10" y="30" width="100" height="40" rx="6" /><path d="M20 42h80M20 52h80M35 61h50" strokeDasharray="6 5" /></>,
};

export default function Art({ product }) {
  if (product.image) return <img className="art" src={product.image} alt={product.name} />;
  return (
    <svg className="art" viewBox="0 0 120 100" fill="none" stroke="currentColor" strokeWidth="3" role="img" aria-label={product.type}>
      {shapes[product.type]}
    </svg>
  );
}
