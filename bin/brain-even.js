#!/usr/bin/env node
import readlineSync from 'readline-sync';

const isEven = (n) => n % 2 === 0;

console.log('Welcome to the Brain Games!');
const name = readlineSync.question('May I have your name? ');
console.log(`Hello, ${name}!`);
console.log('Answer "yes" if the number is even, otherwise answer "no".');

let correct = 0;
while (correct < 3) {
  const n = Math.floor(Math.random() * 100) + 1;
  console.log(`Question: ${n}`);
  const answer = readlineSync.question('Your answer: ').toLowerCase();
  const expected = isEven(n) ? 'yes' : 'no';
  if (answer === expected) {
    console.log('Correct!');
    correct += 1;
  } else {
    console.log(`'${answer}' is wrong answer ;(. Correct answer was '${expected}'.`);
    console.log(`Let's try again, ${name}!`);
    process.exit(0);
  }
}
console.log(`Congratulations, ${name}!`);