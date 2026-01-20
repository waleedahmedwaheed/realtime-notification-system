const ws = new WebSocket("ws://localhost:4000");

ws.onmessage = event => {
  const data = JSON.parse(event.data);
  const li = document.createElement("li");
  li.innerText = `${data.message} (${data.time})`;
  document.getElementById("list").appendChild(li);
};
