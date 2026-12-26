var e=`// Problem: Multi-step form
// Step 1 asks for a name. Step 2 asks for an email. Then show a review.
//
// How it works:
// \`step\` decides which screen to render. Name and email stay in state
// so going Back does not lose what the user typed.

import { useState } from 'react';

/**
 * A two-step form with a review screen.
 */
export function FormWizard() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (step === 1) {
    return (
      <section>
        <p>Step 1 of 2</p>
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" />
        {/* Next stays disabled until a name is entered. */}
        <button type="button" onClick={() => setStep(2)} disabled={!name}>
          Next
        </button>
      </section>
    );
  }

  if (step === 2) {
    return (
      <section>
        <p>Step 2 of 2</p>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
        />
        <button type="button" onClick={() => setStep(1)}>
          Back
        </button>
        <button type="button" onClick={() => setStep(3)} disabled={!email}>
          Review
        </button>
      </section>
    );
  }

  return (
    <section>
      <p>
        {name} · {email}
      </p>
      <button type="button" onClick={() => setStep(2)}>
        Back
      </button>
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Form-Wizard-8p9U3vgE.js.map