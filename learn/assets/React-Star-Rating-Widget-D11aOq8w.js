var e=`// Problem: Star rating
// Click a star to set the rating. Hover to preview.
//
// How it works:
// \`rating\` is the saved value. \`hover\` is the temporary preview.
// The stars shown are hover if the mouse is over a star, otherwise rating.

import { useState } from 'react';

/**
 * A five-star rating control with hover preview.
 */
export function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  // Prefer the hover preview while the pointer is over a star.
  const shown = hover || rating;

  return (
    <section>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          {star <= shown ? '★' : '☆'}
        </button>
      ))}
      <p>Rating: {rating}</p>
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Star-Rating-Widget-D11aOq8w.js.map