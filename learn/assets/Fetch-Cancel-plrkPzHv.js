var e=`// Problem: Cancellable fetch
// Return the request promise and a cancel() function.
//
// Example:
//   const req = cancellableFetch('/api');
//   req.cancel();
//
// How it works:
// AbortController is created with the request. cancel() calls abort(),
// which rejects the fetch promise.

/**
 * Starts a fetch and returns a cancel function for that request.
 */
function cancellableFetch(url) {
  const controller = new AbortController();
  const promise = fetch(url, { signal: controller.signal });
  return {
    promise,
    cancel: () => controller.abort(),
  };
}

const input = { url: 'https://httpbin.org/delay/2', cancel: true };
const request = cancellableFetch(input.url);

// Cancel immediately so the demo does not wait for the slow response.
request.cancel();

console.log('Input');
console.log(input);

try {
  await request.promise;
  console.log('Output');
  console.log('finished'); // "finished"
} catch (error) {
  console.log('Output');
  console.log(\`cancelled \${error.name}\`); // "cancelled AbortError"
}
`;export{e as default};
//# sourceMappingURL=Fetch-Cancel-plrkPzHv.js.map