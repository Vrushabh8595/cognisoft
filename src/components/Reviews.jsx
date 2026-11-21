import { useEffect, useState } from "react";
import reviews from "../content/reviews.json";

export default function Reviews() {
  const [i, setI] = useState(0);
  const n = reviews.length;
  useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % n), 6000);
    return () => clearInterval(t);
  }, [i, n]);
  const go = k => setI(((k % n) + n) % n);
  return (
    <div className="slider reveal">
      <div className="slides" style={{ transform: `translateX(-${i * 100}%)` }}>
        {reviews.map(r => (
          <figure className="review" key={r.name}>
            <blockquote>{r.quote}</blockquote>
            <figcaption><b>{r.name}</b><span>{r.role}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="slider-ctrl">
        <button className="sbtn" onClick={() => go(i - 1)} aria-label="Previous review"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
        <div className="dots">
          {reviews.map((r, k) => <button key={r.name} className={k === i ? "on" : ""} aria-label={`Review ${k + 1}`} onClick={() => go(k)} />)}
        </div>
        <button className="sbtn" onClick={() => go(i + 1)} aria-label="Next review"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
      </div>
    </div>
  );
}
