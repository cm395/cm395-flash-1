const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3951;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const knowledge = [
  {
    keys: ["hello", "hi", "hey", "namaste"],
    answer: "Hello! Main CM395 Flash 1 hoon. Aap mujhse general knowledge, computers, science, maths aur basic study questions pooch sakte hain."
  },
  {
    keys: ["who are you", "tum kaun", "aap kaun", "your name", "naam"],
    answer: "Main CM395 Flash 1 hoon — ek basic experimental AI-style assistant. Version 1 mein main built-in knowledge aur simple rules se answers deta hoon."
  },
  {
    keys: ["india capital", "capital of india", "bharat ki rajdhani"],
    answer: "India ki rajdhani New Delhi hai."
  },
  {
    keys: ["computer", "what is computer"],
    answer: "Computer ek electronic machine hai jo input leta hai, instructions ke according data process karta hai aur output deta hai."
  },
  {
    keys: ["artificial intelligence", "what is ai", "ai kya"],
    answer: "Artificial Intelligence (AI) computer systems ko aise tasks karne ki capability dene ka field hai jinmein aam taur par human intelligence ki zarurat hoti hai, jaise language samajhna, patterns pehchanna aur predictions karna."
  },
  {
    keys: ["python"],
    answer: "Python ek popular high-level programming language hai. Iska syntax relatively simple hai aur ise web development, automation, data science aur AI/ML mein use kiya jata hai."
  },
  {
    keys: ["html"],
    answer: "HTML ka full form HyperText Markup Language hai. Ye web pages ki structure banane ke liye use hoti hai."
  },
  {
    keys: ["css"],
    answer: "CSS ka full form Cascading Style Sheets hai. Ye websites ka layout, colors, typography aur visual design control karta hai."
  },
  {
    keys: ["javascript"],
    answer: "JavaScript ek programming language hai jo websites ko interactive banati hai. Isse buttons, dynamic content, APIs aur web applications banaye ja sakte hain."
  }
];

function calculate(input) {
  const m = input.match(/^\s*(?:calculate\s+)?(-?\d+(?:\.\d+)?)\s*([+\-*\/])\s*(-?\d+(?:\.\d+)?)\s*\??\s*$/i);
  if (!m) return null;
  const a = Number(m[1]), b = Number(m[3]), op = m[2];
  if (op === "+") return `${a} + ${b} = ${a + b}`;
  if (op === "-") return `${a} - ${b} = ${a - b}`;
  if (op === "*") return `${a} × ${b} = ${a * b}`;
  if (op === "/" && b !== 0) return `${a} ÷ ${b} = ${a / b}`;
  if (op === "/" && b === 0) return "Kisi number ko zero se divide nahi kiya ja sakta.";
}

function reply(message) {
  const text = String(message || "").trim();
  const lower = text.toLowerCase();

  if (!text) return "Please koi question type karein.";

  const math = calculate(lower);
  if (math) return math;

  for (const item of knowledge) {
    if (item.keys.some(k => lower.includes(k))) return item.answer;
  }

  if (lower.includes("thank")) return "You're welcome!";

  return `Mere basic Version 1 knowledge base mein abhi is question ka reliable answer nahi hai. Main guess nahi karunga. Aap question ko thoda simple ya specific karke pooch sakte hain.\n\nQuestion: "${text}"`;
}

app.post("/api/chat", (req, res) => {
  res.json({
    model: "CM395 Flash 1",
    response: reply(req.body.message)
  });
});

app.get("*", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`CM395 Flash 1 running at http://localhost:${PORT}`);
});
