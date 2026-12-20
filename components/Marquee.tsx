const items = [
  "Pure Cotton",
  "7-Day Return & Exchange",
  "Surat Showroom",
  "Hand-Finished Details",
  "Free Shipping Over ₹999",
  "Elegance In Every Thread",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <span key={half} style={{ display: "contents" }}>
            {row.map((item, i) => (
              <span className="marquee-item" key={`${half}-${i}`}>
                {item} <i />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
