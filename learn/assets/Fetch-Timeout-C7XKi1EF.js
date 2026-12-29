var e=`// Problem: Fetch with timeout
// Abort the request if it takes longer than \`timeout\` ms.
//
// Example:
//   await fetchWithTimeout('/api', 1000)
//
// How it works:
// AbortController can cancel fetch. A timer calls abort() if the request
// is still running. The timer is always cleared in finally.

/**
 * Fetches \`url\` and aborts if it takes longer than \`timeout\` ms.
 */
async function fetchWithTimeout(url, timeout) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    return await fetch(url, { signal: controller.signal });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(\`Timed out after \${timeout}ms\`);
    }
    throw error;
  } finally {
    // The request finished, so the timeout is no longer needed.
    clearTimeout(timer);
  }
}

const input = { url: 'https://httpbin.org/delay/0', timeout: 2000 };

console.log('Input');
console.log(input);

try {
  const response = await fetchWithTimeout(input.url, input.timeout);
  console.log('Output');
  console.log({ status: response.status }); // { status: 200 }
} catch (error) {
  console.log('Output');
  console.log(error.message); // Error message
}
`;export{e as default};
//# sourceMappingURL=Fetch-Timeout-C7XKi1EF.js.map