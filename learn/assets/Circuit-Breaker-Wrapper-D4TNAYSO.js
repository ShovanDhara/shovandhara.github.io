var e=`// Problem: Circuit breaker
// After too many failures, stop calling the function for a while.
// Then allow one trial call. If it works, start calling again.
//
// States: closed → open → half-open → closed
//
// How it works:
// closed: calls go through.
// open: calls fail immediately until the cooldown ends.
// half-open: one trial call decides whether to close or open again.

/**
 * Wraps \`fn\` so repeated failures trip the circuit.
 */
function createCircuitBreaker(fn, { failLimit = 2, cooldown = 50 } = {}) {
  let failures = 0;
  let openedAt = 0;
  let state = 'closed';

  return async function (...args) {
    if (state === 'open') {
      // Still cooling down, so refuse the call.
      if (Date.now() - openedAt < cooldown) throw new Error('circuit open');

      // Cooldown finished. Allow one trial call.
      state = 'half-open';
    }

    try {
      const result = await fn(...args);

      // Success resets the breaker.
      failures = 0;
      state = 'closed';
      return result;
    } catch (error) {
      failures++;
      if (failures >= failLimit) {
        state = 'open';
        openedAt = Date.now();
      }
      throw error;
    }
  };
}

let shouldFail = true;
const callApi = createCircuitBreaker(async () => {
  if (shouldFail) throw new Error('fail');
  return 'ok';
});

const output = [];
for (const step of [1, 2, 3]) {
  try {
    output.push({ step, result: await callApi() });
  } catch (error) {
    output.push({ step, error: error.message });
  }
}

// Wait for cooldown, then let the API succeed.
await new Promise((resolve) => setTimeout(resolve, 60));
shouldFail = false;
output.push({ step: 'retry', result: await callApi() });

console.log('Input');
console.log(['fail', 'fail', 'fail', 'wait', 'success']);
console.log('Output');
console.log(output); // [{ step: 1, error: "fail" }, { step: 2, error: "fail" }, { step: 3, error: "circuit open" }, { step: "retry", result: "ok" }]
`;export{e as default};
//# sourceMappingURL=Circuit-Breaker-Wrapper-D4TNAYSO.js.map