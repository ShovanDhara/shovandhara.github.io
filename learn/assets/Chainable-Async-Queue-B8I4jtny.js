var e=`// Problem: Chainable async queue
// Queue async steps and run them in order. Each method returns \`this\` so calls can chain.
//
// Example:
//   driver.pick('Ada').drive('airport').drop().run()
//
// How it works:
// pick/drive/drop only record async steps and return \`this\`.
// run() awaits those steps one after another.

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Builds a sequence of async driver actions.
 */
class Driver {
  constructor() {
    this.steps = [];
    this.log = [];
  }

  pick(name) {
    this.steps.push(async () => {
      this.log.push(\`pick \${name}\`);
      await delay(10);
    });
    return this;
  }

  drive(place) {
    this.steps.push(async () => {
      this.log.push(\`drive \${place}\`);
      await delay(10);
    });
    return this;
  }

  drop() {
    this.steps.push(async () => {
      this.log.push('drop');
      await delay(10);
    });
    return this;
  }

  /**
   * Runs the recorded steps in the order they were chained.
   */
  async run() {
    for (const step of this.steps) await step();
  }
}

const driver = new Driver();
await driver.pick('Ada').drive('airport').drop().run();

console.log('Input');
console.log(['pick Ada', 'drive airport', 'drop']);
console.log('Output');
console.log(driver.log); // ["pick Ada", "drive airport", "drop"]
`;export{e as default};
//# sourceMappingURL=Chainable-Async-Queue-B8I4jtny.js.map