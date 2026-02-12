import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";

import {
  getDatabase,
  ref,
  set,
  push,
  onValue
} from
"https://www.gstatic.com/firebasejs/10.0.0/firebase-database.js";


// ✅ Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyA15F19jIzQeN5lAmha_0lllCgLkxQWmUU",
  authDomain: "rock-paper-chat.firebaseapp.com",
  projectId: "rock-paper-chat",
  storageBucket: "rock-paper-chat.firebasestorage.app",
  messagingSenderId: "463950643733",
  appId: "1:463950643733:web:24cf997da0a1e0719a441c"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


// Player ID
let playerId = "player" + Math.floor(Math.random() * 1000);
document.getElementById("status").innerText =
  "You are: " + playerId;


// 🎮 PLAY MOVE
window.playMove = function(choice) {
  set(ref(db, "game/moves/" + playerId), choice);

  document.getElementById("result").innerText =
    "You chose " + choice + "... waiting...";
};


// LISTEN MOVES
onValue(ref(db, "game/moves"), (snapshot) => {

  const moves = snapshot.val();

  if (moves && Object.keys(moves).length === 2) {

    let players = Object.keys(moves);

    let p1 = moves[players[0]];
    let p2 = moves[players[1]];

    document.getElementById("result").innerText =
      `P1: ${p1} | P2: ${p2} → ${winner(p1, p2)}`;
  }
});

function winner(a, b) {
  if (a === b) return "Draw!";
  if (
    (a === "rock" && b === "scissors") ||
    (a === "paper" && b === "rock") ||
    (a === "scissors" && b === "paper")
  ) return "Player 1 Wins!";
  return "Player 2 Wins!";
}


// 💬 CHAT TOGGLE
window.toggleChat = function() {
  let chat = document.getElementById("chatWindow");

  chat.style.display =
    (chat.style.display === "flex") ? "none" : "flex";
};


// 💬 SEND MESSAGE
window.sendMessage = function() {

  let text = document.getElementById("chatInput").value;
  if (text === "") return;

  push(ref(db, "game/chat"), {
    player: playerId,
    message: text
  });

  document.getElementById("chatInput").value = "";
};


// 💬 LISTEN CHAT
onValue(ref(db, "game/chat"), (snapshot) => {

  let chatData = snapshot.val();
  let chatBox = document.getElementById("chatBox");

  chatBox.innerHTML = "";

  for (let key in chatData) {
    let msg = chatData[key];

    chatBox.innerHTML +=
      `<p><b>${msg.player}:</b> ${msg.message}</p>`;
  }

  chatBox.scrollTop = chatBox.scrollHeight;
});
