import readline from "node:readline";
import type { Interface } from "node:readline";

const rl: Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

interface Question {
  text: string;
  answer: string | number | boolean;
  help?: string;
}

// let question: Question = {
//   text: "Vad heter Sveriges huvudstad?",
//   answer: "Stockholm",
// };

function isCorrect(q: Question, input: string): boolean {
  const userInput = input.trim().toLowerCase();

  if (typeof q.answer === "string") return userInput === q.answer.toLowerCase();
  if (typeof q.answer === "number") return Number(userInput) === q.answer;
  if (typeof q.answer === "boolean")
    return (
      (q.answer && ["true", "ja"].includes(userInput)) ||
      (!q.answer && ["false", "nej"].includes(userInput))
    );

  return false;
}

const questions: Question[] = [
  { text: "Vad heter Sveriges huvudstad?", answer: "Stockholm" },
  {
    text: "Hur många ben har en spindel?",
    answer: 8,
    help: "Fler än en insekt",
  },
  {
    text: "Är 100 en jämn siffra? (true/false)",
    answer: true,
    help: "Kolla om den går att dela med 2",
  },
];

function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

async function main() {
  let score = 0;

  for (const q of questions) {
    let userAnswer = await ask(rl, q.text);

    if (userAnswer.trim().toLowerCase() === "hjälp") {
      if (q.help) {
        console.log("Ledtråd: " + q.help);
      } else {
        console.log("Ingen ledtråd för denna fråga.");
      }
      userAnswer = await ask(rl, q.text);
    }

    if (isCorrect(q, userAnswer)) {
      score += 2;
      console.log("Rätt svar (+2 poäng)");
    } else {
      score -= 1;
      console.log("Fel svar. (-1 poäng) Rätt svar är: " + q.answer);
    }
  }

  console.log(`Din slutpoäng är: ${score}`);
  rl.close();
}

main();
