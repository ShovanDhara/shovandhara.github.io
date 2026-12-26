var e=`// Problem: Star rating
// Click a star to set the rating. Hover to preview.

import { useState } from 'react';

export function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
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
//# sourceMappingURL=React-Star-Rating-Widget-DhhuZwB5.js.map