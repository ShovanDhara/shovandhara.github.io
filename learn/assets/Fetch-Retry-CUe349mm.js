var e=`// Problem: Fetch with retry
// If a request fails, wait and try again, up to \`retries\` times.
//
// Example:
//   await fetchWithRetry('/api', 3)
//
// How it works:
// Loop through attempts. On failure, wait with exponential backoff
// (50ms, 100ms, 200ms, ...) and try again. After the last failure, throw.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetches \`url\`, retrying failed attempts.
 */
async function fetchWithRetry(url, retries = 3) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
      return response;
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        // Wait longer after each failed attempt.
        await sleep(50 * 2 ** attempt);
      }
    }
  }

  throw lastError;
}

const input = { url: 'https://httpbin.org/status/200', retries: 2 };

console.log('Input');
console.log(input);

try {
  const response = await fetchWithRetry(input.url, input.retries);
  console.log('Output');
  console.log({ status: response.status }); // { status: 200 }
} catch (error) {
  console.log('Output');
  console.log(error.message); // Error message
}
`;export{e as default};
//# sourceMappingURL=Fetch-Retry-CUe349mm.js.map