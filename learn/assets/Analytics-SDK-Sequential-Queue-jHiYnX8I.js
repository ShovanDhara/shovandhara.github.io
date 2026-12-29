var e=`// Problem: Analytics queue
// logEvent() should send events one after another, in order.
//
// Example:
//   sdk.logEvent('open');
//   sdk.logEvent('click');
//   // sends open, then click
//
// How it works:
// Events are pushed onto a queue. flush() sends them one by one.
// If a send is already running, later logEvent() calls just enqueue.

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const sent = [];

/**
 * Sends analytics events in the order they were logged.
 */
class Analytics {
  constructor() {
    this.queue = [];
    this.sending = false;
  }

  /**
   * Queues an event and starts sending if nothing is in flight.
   */
  logEvent(name) {
    this.queue.push(name);
    void this.flush();
  }

  /**
   * Sends queued events one at a time.
   */
  async flush() {
    // Another flush is already draining the queue.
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
console.log(sent); // ["open", "click", "close"]
`;export{e as default};
//# sourceMappingURL=Analytics-SDK-Sequential-Queue-jHiYnX8I.js.map