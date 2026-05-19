const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");

const users = [
  {
    username: "nagah",
    password: "Delta@Nagah2024",
    role: "admin",
    name: "نجاح",
  },
  {
    username: "fawzy",
    password: "Delta@Fawzy2024",
    role: "accountant",
    name: "فوزي",
  },
  {
    username: "walid",
    password: "Delta@Walid2024",
    role: "admin",
    name: "وليد",
  },
  {
    username: "mahmoud",
    password: "Delta@Mahmoud2024",
    role: "admin_readonly",
    name: "محمود",
  },
  {
    username: "roqaya",
    password: "Delta@Roqaya2024",
    role: "staff",
    name: "رقية",
  },
  {
    username: "shaimaa",
    password: "Delta@Shaimaa2024",
    role: "staff",
    name: "شيماء",
  },
  {
    username: "wafaa",
    password: "Delta@Wafaa2024",
    role: "staff",
    name: "وفاء",
  },
  {
    username: "islam",
    password: "Delta@Islam2024",
    role: "staff",
    name: "إسلام",
  },
  { username: "doaa", password: "Delta@Doaa2024", role: "staff", name: "دعاء" },
  {
    username: "menna",
    password: "Delta@Menna2024",
    role: "staff",
    name: "منة",
  },
];

const hashed = users.map((u) => ({
  username: u.username,
  password: bcrypt.hashSync(u.password, 10),
  role: u.role,
  name: u.name,
  createdAt: new Date().toISOString(),
}));

const outPath = path.join(__dirname, "data", "db", "delta_users.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(hashed, null, 2), "utf8");

console.log("✅ delta_users.json created successfully!");
hashed.forEach((u) => console.log(`  • ${u.username} — ${u.name} — ${u.role}`));
