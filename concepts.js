const out = [];
const log = (msg) => out.push(msg);

export function runConceptDemos() {
  // 1. CALL STACK: functions are pushed when called, popped when they return (LIFO)
  const stack = [];
  function third()  { stack.push("third");  return "done"; }
  function second() { stack.push("second"); return third(); }
  function first()  { stack.push("first");  return second(); }
  first();
  log(`Call stack order (push): ${stack.join(" -> ")}  | pops in reverse: third, second, first`);

  // 2. LEXICAL ENVIRONMENT / CLOSURE: a function remembers the scope where it was written
  function makeCounter() {
    let count = 0;                 // lives in makeCounter's lexical environment
    return () => ++count;          // inner function keeps access to `count`
  }
  const counter = makeCounter();
  counter(); counter();
  log(`Closure counter after 2 calls: ${counter()}`);

  // 3. var vs let vs const
  function scopeDemo() {
    if (true) {
      var a = "var: function-scoped";
      let b = "let: block-scoped";
      const c = "const: block-scoped, no reassignment";
    }
    log(a);                                  // works
    log(typeof b + " / " + typeof c);        // "undefined / undefined" (not visible outside block)
  }
  scopeDemo();

  // var is hoisted and initialised as undefined
  log(`var hoisting: ${typeof hoisted} (value is undefined, no error)`);
  var hoisted = 5;

  // 4. TEMPORAL DEAD ZONE: let/const are hoisted but NOT initialised until their line runs
  try {
    log(tdz);          // ReferenceError
    let tdz = 10;
  } catch (err) {
    log(`TDZ error: ${err.name} - ${err.message}`);
  }

  // const prevents reassignment, not mutation
  const person = { name: "Asha" };
  person.name = "Asha Rao";
  log(`const object mutated OK: ${person.name}`);

  return out.join("\n");
}
