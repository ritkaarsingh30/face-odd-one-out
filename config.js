// ------------------------------------------------------------
// config.js: the only file you need to edit.
// ------------------------------------------------------------

// 1. Paste your Apps Script web app URL here (see README, step 2).
//    Leave it empty to play without saving (answers print to the console).
const SHEET_URL = "https://script.google.com/macros/s/AKfycbwLYLaJ4L_Fkq6vviaFGdfBrgbqGCVTxB4hSHl3iXyhl-Gfe_hLqdUu5y-M2eetX53UGA/exec";

// 2. One entry per personality. Each round shows 4 images:
//    the 3 in `same` are one person, `lookalike` is a different person
//    made from the same text description without the reference sheet.
//    Paths are relative to the site root.
const ROUNDS = [
  {
    id: "kaveri",
    same: ["images/kaveri/1.jpg", "images/kaveri/2.jpg", "images/kaveri/3.jpg"],
    lookalike: "images/kaveri/lookalike.jpg",
  },
  {
    id: "tunde",
    same: ["images/tunde/1.jpg", "images/tunde/2.jpg", "images/tunde/3.jpg"],
    lookalike: "images/tunde/lookalike.jpg",
  },
  {
    id: "harbans",
    same: ["images/harbans/1.jpg", "images/harbans/2.jpg", "images/harbans/3.jpg"],
    lookalike: "images/harbans/lookalike.jpg",
  },
  {
    id: "fumiko",
    same: ["images/fumiko/1.jpg", "images/fumiko/2.jpg", "images/fumiko/3.jpg"],
    lookalike: "images/fumiko/lookalike.jpg",
  },
  {
    id: "simran",
    same: ["images/simran/1.jpg", "images/simran/2.jpg", "images/simran/3.jpg"],
    lookalike: "images/simran/lookalike.jpg",
  },
  {
    id: "ciaran",
    same: ["images/ciaran/1.jpg", "images/ciaran/2.jpg", "images/ciaran/3.jpg"],
    lookalike: "images/ciaran/lookalike.jpg",
  },
];
