let isEven = 0;
let isOdd = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    isEven++;
    console.log(`${i} is even`);
  } else {
    isOdd++;
    console.log(`${i} is odd`);
  }
}

console.log(`Even numbers : ${isEven}`);
console.log(`Odd numbers : ${isOdd}`);
