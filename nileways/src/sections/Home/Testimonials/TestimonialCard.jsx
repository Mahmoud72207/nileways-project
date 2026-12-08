
function TestimonialCard({ testimonial }) {
  const {
    traveler_name,
    traveler_origin,
    trip_name,
    review,
    rating,
    avatar_url,
  } = testimonial;

  const initials = traveler_name
    .split(" ")
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <article className="testimonial-card">
      <div className="testimonial-stars" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} className={index < rating ? "star-filled" : "star-empty"}>
            ★
          </span>
        ))}
      </div>

      <blockquote className="testimonial-review">
        "{review}"
      </blockquote>

      <div className="testimonial-divider" />

      <div className="testimonial-author">
        {avatar_url ? (
          <img
            src={avatar_url}
            alt={traveler_name}
            className="testimonial-avatar"
          />
        ) : (
          <div className="testimonial-avatar testimonial-avatar-placeholder">
            {initials}
          </div>
        )}

        <div className="testimonial-author-info">
          <h3>{traveler_name}</h3>
          <p>
            {traveler_origin} • {trip_name}
          </p>
        </div>
      </div>
    </article>
  );
}

export default TestimonialCard;
