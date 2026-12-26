var e=`// Problem: Analytics queue
// logEvent() should send events one after another, in order.
//
// Example:
//   sdk.logEvent('open');
//   sdk.logEvent('click');
//   // sends open, then click

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const sent = [];

class Analytics {
  constructor() {
    this.queue = [];
    this.sending = false;
  }

  logEvent(name) {
    this.queue.push(name);
    void this.flush();
  }

  async flush() {
    if (this.sending) return;
    this.sending = true;

    while (this.queue.length) {
      const name = this.queue.shift();
      sent.push(name);
      await delay(20);
    }

    this.sending = false;
  }
}

const sdk = new Analytics();
const input = ['open', 'click', 'close'];
for (const name of input) sdk.logEvent(name);
await delay(80);

console.log('Input');
console.log(input);
console.log('Output');
console.log(sent);
`;export{e as default};
//# sourceMappingURL=Analytics-SDK-Sequential-Queue-BxdjGckM.js.map