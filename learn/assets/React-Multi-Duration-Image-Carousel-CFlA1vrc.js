var e=`// Problem: Carousel
// Show one slide at a time. Next / previous change the slide.
//
// How it works:
// \`index\` is the current slide. Next adds 1, Prev subtracts 1.
// \`% SLIDES.length\` wraps around from the last slide to the first.

import { useState } from 'react';

const SLIDES = ['Sunrise', 'Forest', 'Ocean'];

/**
 * A simple previous / next image carousel.
 */
export function Carousel() {
  const [index, setIndex] = useState(0);

  return (
    <section>
      <p>{SLIDES[index]}</p>
      <button
        type="button"
        onClick={() => setIndex((i) => (i + SLIDES.length - 1) % SLIDES.length)}
      >
        Prev
      </button>
      <button type="button" onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}>
        Next
      </button>
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Multi-Duration-Image-Carousel-CFlA1vrc.js.map