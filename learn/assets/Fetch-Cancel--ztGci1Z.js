var e=`// Problem: Cancellable fetch
// Return the request promise and a cancel() function.
//
// Example:
//   const req = cancellableFetch('/api');
//   req.cancel();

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
request.cancel();

console.log('Input');
console.log(input);

try {
  await request.promise;
  console.log('Output');
  console.log('finished');
} catch (error) {
  console.log('Output');
  console.log(\`cancelled \${error.name}\`);
}
`;export{e as default};
//# sourceMappingURL=Fetch-Cancel--ztGci1Z.js.map