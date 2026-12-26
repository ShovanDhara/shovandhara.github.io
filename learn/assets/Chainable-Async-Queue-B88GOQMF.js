var e=`// Problem: Chainable async queue
// Queue async steps and run them in order. Each method returns \`this\` so calls can chain.
//
// Example:
//   driver.pick('Ada').drive('airport').drop().run()

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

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

  async run() {
    for (const step of this.steps) await step();
  }
}

const driver = new Driver();
await driver.pick('Ada').drive('airport').drop().run();

console.log('Input');
console.log(['pick Ada', 'drive airport', 'drop']);
console.log('Output');
console.log(driver.log);
`;export{e as default};
//# sourceMappingURL=Chainable-Async-Queue-B88GOQMF.js.map