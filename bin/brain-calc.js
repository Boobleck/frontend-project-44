#!/usr/bin/env node
import readlineSync from 'readline-sync';

const makeQuestion = () => {
  const a = Math.floor(Math.random() * 100) + 1;
  const b = Math.floor(Math.random() * 100) + 1;
  const ops = ['+', '-', '*'];
  const op = ops[Math.floor(Math.random() * ops.length)];
  let result;
  if (op === '+') result = a + b;
  else if (op === '-') result = a - b;
  else result = a * b;
  return [a, b, op, result];
};

console.log('Welcome to the Brain Games!');
const name = readlineSync.question('May I have your name? ');
console.log(`Hello, ${name}!`);
console.log('What is the result of the expression?');

let correct = 0;
while (correct < 3) {
  const [a, b, op, result] = makeQuestion();
  console.log(`Question: ${a} ${op} ${b}`);
  const answer = readlineSync.question('Your answer: ');
  if (Number(answer) === result) {
    console.log('Correct!');
    correct += 1;
  } else {
    console.log(`'${answer}' is wrong answer ;(. Correct answer was '${result}'.`);
    console.log(`Let's try again, ${name}!`);
    process.exit(0);
  }
}
console.log(`Congratulations, ${name}!`);