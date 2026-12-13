export const XENITH_TECH_HUNT_QUESTIONS: Array<{
  id: number;
  type: string;
  question: string;
  answer: string | string[];
  imageUrl: string | null;
}> = [
  {
    id: 0,
    type: "hex",
    question:
      "58454e495448554e5420564552494649434154494f4e204b455931 (Answer format: XEN-1-XXXXXX)",
    answer: "XEN-1-ALPHA",
    imageUrl: null,
  },
  {
    id: 1,
    type: "image",
    question: "Only light reveals truth",
    answer: "Relic",
    imageUrl: "/xenith/tech-hunt/shadow-1.png",
  },
  {
    id: 2,
    type: "hex",
    question:
      "57686174206861732068616e6473206275742063616e6e6f7420636c61703f (Answer format: word)",
    answer: "clock",
    imageUrl: null,
  },
  {
    id: 3,
    type: "morse",
    question: "Solve the Riddle: (Try to write the code manually instead of just copy-pasting it.)",
    answer: "EMBERS NEVER DIE",
    imageUrl: "/xenith/tech-hunt/morse-1.png",
  },
  {
    id: 4,
    type: "video",
    question: "https://youtu.be/dQw4w9WgXcQ (Focus on the visuals, not the audio)",
    answer: "Potion",
    imageUrl: null,
  },
  {
    id: 5,
    type: "morse",
    question: "Solve the Riddle: (Try to write the code manually instead of just copy-pasting it.)",
    answer: "ONLY FIRE SURVIVES",
    imageUrl: "/xenith/tech-hunt/morse-2.png",
  },
  {
    id: 6,
    type: "hex",
    question: "576861742072657665616c732068696464656e20706174687320776974686f757420737065616b696e673f (Answer format: word)",
    answer: "map",
    imageUrl: null,
  },
  {
    id: 7,
    type: "video",
    question: "https://youtu.be/9bZkp7q19f0 (Focus on the visuals, not the audio)",
    answer: "Vortex",
    imageUrl: null,
  },
  {
    id: 8,
    type: "morse",
    question: "Solve the Riddle: (Try to write the code manually instead of just copy-pasting it.)",
    answer: "SEEK THE FALLEN WINGS",
    imageUrl: "/xenith/tech-hunt/morse-3.png",
  },
  {
    id: 9,
    type: "image",
    question: "Solve the riddle shown in this image.",
    answer: ["xenith", "STC", "Student Technical Council"],
    imageUrl: "/xenith/tech-hunt/riddle-1.png",
  },
  {
    id: 10,
    type: "hex",
    question: "57686174206265636f6d65732076616c7561626c65206f6e6c79207768656e2068696464656e3f (Answer format: word)",
    answer: ["treasure", "secret"],
    imageUrl: null,
  },
  {
    id: 11,
    type: "video",
    question: "https://youtu.be/JGwWNGJdvx8 (Focus on the visuals, not the audio)",
    answer: "Funny",
    imageUrl: null,
  },
  {
    id: 12,
    type: "image",
    question: "Brightness breaks the illusion",
    answer: "Vault",
    imageUrl: "/xenith/tech-hunt/shadow-2.png",
  },
  {
    id: 13,
    type: "image",
    question: "Darkness protects the message",
    answer: "Prism",
    imageUrl: "/xenith/tech-hunt/shadow-3.png",
  },
  {
    id: 14,
    type: "hex",
    question: "5768617420676574732077657474657220746865206d6f72652069742064726965733f (Answer format: hex)",
    answer: "746f77656c",
    imageUrl: null,
  },
  {
    id: 15,
    type: "morse",
    question: "Solve the Riddle: (Try to write the code manually instead of just copy-pasting it.)",
    answer: "THE CODE WAS FRACTURED",
    imageUrl: "/xenith/tech-hunt/morse-4.png",
  },
  {
    id: 16,
    type: "hex",
    question: "57686174206c6f73657320697473206865616420696e20746865206d6f726e696e67206275742067657473206974206261636b206174206e696768743f (Answer format: hex)",
    answer: "70696c6c6f77",
    imageUrl: null,
  },
  {
    id: 17,
    type: "image",
    question: "Darkness protects the message",
    answer: "Spell",
    imageUrl: "/xenith/tech-hunt/shadow-4.png",
  },
  {
    id: 18,
    type: "morse",
    question: "Solve the Riddle: (Try to write the code manually instead of just copy-pasting it.)",
    answer: "THE DISTORTION WAS INTENTIONAL",
    imageUrl: "/xenith/tech-hunt/morse-5.png",
  },
  {
    id: 19,
    type: "hex",
    question: "5768617420686173206d616e79206b657973206275742063616e6e6f74206f70656e20612073696e676c65206c6f636b3f (Answer format: hex)",
    answer: "7069616e6f",
    imageUrl: null,
  },
];

export const XENITH_TECH_HUNT_SEED_DATA = [
  {
    teamName: "Neon Nomads",
    leaderName: "Aryan Sharma",
    leaderEmail: "aryan_ua2503cdh100@iitp.ac.in",
    members: [
      { name: "Aryan Sharma", email: "aryan_ua2503cdh100@iitp.ac.in" },
      { name: "Sneha Verma", email: "sneha_ua2503aih101@iitp.ac.in" },
    ],
    route: {
      routeCode: "XEN-NEON-NOMADS-01",
      levels: [
        { level: 1, route: "nescafe", clue: "The air here is never truly silent. Thoughts are exchanged faster than time itself.", questionIndex: 0 },
        { level: 2, route: "clh", clue: "The First Seal hides where questions outnumber answers.", questionIndex: 1 },
        { level: 3, route: "graffiti", clue: "Not every xenith rises to the sky. Some remain trapped within walls.", questionIndex: 2 },
        { level: 4, route: "oat", clue: "Not all chambers were built to contain people.", questionIndex: 3 },
        { level: 5, route: "admin-block", clue: "You have followed echoes, symbols, and forgotten routes.", questionIndex: 4 },
      ],
    },
  },
  {
    teamName: "Quantum Quests",
    leaderName: "Riya Singh",
    leaderEmail: "riya_ua2503cdh200@iitp.ac.in",
    members: [
      { name: "Riya Singh", email: "riya_ua2503cdh200@iitp.ac.in" },
      { name: "Kabir Das", email: "kabir_ua2503aih201@iitp.ac.in" },
      { name: "Ishaan Mehta", email: "ishaan_ua2503cdh202@iitp.ac.in" },
    ],
    route: {
      routeCode: "XEN-QUANTUM-QUESTS-02",
      levels: [
        { level: 1, route: "clh", clue: "The First Seal hides where questions outnumber answers.", questionIndex: 5 },
        { level: 2, route: "graffiti", clue: "Not every xenith rises to the sky. Some remain trapped within walls.", questionIndex: 6 },
        { level: 3, route: "oat", clue: "Not all chambers were built to contain people.", questionIndex: 7 },
        { level: 4, route: "nescafe", clue: "The air here is never truly silent.", questionIndex: 8 },
        { level: 5, route: "admin-block", clue: "You have followed echoes, symbols, and forgotten routes.", questionIndex: 9 },
      ],
    },
  },
  {
    teamName: "Cyber Sentinels",
    leaderName: "Arjun Patel",
    leaderEmail: "arjun_ua2503cdh300@iitp.ac.in",
    members: [
      { name: "Arjun Patel", email: "arjun_ua2503cdh300@iitp.ac.in" },
      { name: "Diya Nair", email: "diya_ua2503aih301@iitp.ac.in" },
      { name: "Vivaan Reddy", email: "vivaan_ua2503cdh302@iitp.ac.in" },
      { name: "Aanya Kapoor", email: "aanya_ua2503aih303@iitp.ac.in" },
    ],
    route: {
      routeCode: "XEN-CYBER-SENTINELS-03",
      levels: [
        { level: 1, route: "nescafe", clue: "The air here is never truly silent.", questionIndex: 10 },
        { level: 2, route: "clh", clue: "The First Seal hides where questions outnumber answers.", questionIndex: 11 },
        { level: 3, route: "airplane", clue: "Once entrusted to outrun the horizon.", questionIndex: 12 },
        { level: 4, route: "married-hostel-road", clue: "Where the campus gathers to move, perform, and compete.", questionIndex: 13 },
        { level: 5, route: "admin-block", clue: "You have followed echoes, symbols, and forgotten routes.", questionIndex: 14 },
      ],
    },
  },
];
