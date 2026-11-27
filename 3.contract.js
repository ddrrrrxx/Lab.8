const checkType = (value, Type) => {
  const isEmpty = value === null || value === undefined;
  // Object(value) перетворює примітив на об'єкт: 2 -> Number
  if (isEmpty || !(Object(value) instanceof Type)) {
    throw new TypeError(`Expected ${Type.name}, got ${String(value)}`);
  }
};

const contract = (fn, ...types) => {
  const resultType = types.pop();
  return (...args) => {
    types.forEach((Type, i) => checkType(args[i], Type));
    const result = fn(...args);
    checkType(result, resultType);
    return result;
  };
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.dir(addNumbers(2, 3)); // 5

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.dir(concatStrings('Hello ', 'world!')); // 'Hello world!'

// перевірка помилки
try {
  addNumbers('2', 3);
} catch (error) {
  console.log(error.message); // Expected Number, got 2
}