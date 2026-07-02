export function Testimonials({ copy }) {
  return (
    <section className="testimonials">
      <div className="wrap">
        <h2>
          {copy.testimonialsH2Pre}
          <span className="highlight">{copy.testimonialsH2Highlight}</span>
        </h2>
        <div className="testimonial-grid">
          {copy.testimonials.map((t) => (
            <div className="testimonial-card" key={t.author}>
              <div className="stars">★★★★★</div>
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <p className="testimonial-author">— {t.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
