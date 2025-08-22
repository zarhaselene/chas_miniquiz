"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// let question: Question = {
//   text: "Vad heter Sveriges huvudstad?",
//   answer: "Stockholm",
// };
function isCorrect(q, input) {
    const normalized = input.trim().toLowerCase();
    if (typeof q.answer === "string")
        return normalized === q.answer.toLowerCase();
    if (typeof q.answer === "number")
        return Number(normalized) === q.answer;
    if (typeof q.answer === "boolean")
        return ((q.answer && ["true", "ja"].includes(normalized)) ||
            (!q.answer && ["false", "nej"].includes(normalized)));
    return false;
}
const questions = [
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
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
async function main() {
    let score = 0;
    for (const q of questions) {
        let userAnswer = await ask(rl, q.text);
        if (userAnswer.trim().toLowerCase() === "hjälp") {
            if (q.help) {
                console.log("Ledtråd: " + q.help);
            }
            else {
                console.log("Ingen ledtråd för denna fråga.");
            }
            userAnswer = await ask(rl, q.text);
        }
        if (isCorrect(q, userAnswer)) {
            score += 2;
            console.log("Rätt svar (+2 poäng)");
        }
        else {
            score -= 1;
            console.log("Fel svar. (-1 poäng) Rätt svar är: " + q.answer);
        }
    }
    console.log(`Din slutpoäng är: ${score}`);
    rl.close();
}
main();
