const socket = io();
let nickname = "";

function join() {
  nickname = document.getElementById("nickname").value;
  if (!nickname) return alert("Digite um nickname");
  socket.emit("join", nickname);
  document.querySelector(".login").classList.add("hidden");
  document.querySelector(".chat").classList.remove("hidden");
}

function send() {
  const text = document.getElementById("text").value;
  if (!text) return;
  socket.emit("message", { nickname, text });
  document.getElementById("text").value = "";
}

socket.on("message", (msg) => {
  const div = document.createElement("div");
  div.textContent = `${msg.nickname}: ${msg.text}`;
  document.getElementById("messages").appendChild(div);
});

socket.on("users", (users) => {
  const ul = document.getElementById("users");
  ul.innerHTML = "";
  users.forEach(u => {
    const li = document.createElement("li");
    li.textContent = u;
    ul.appendChild(li);
  });
});
