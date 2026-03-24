// 1. implement a functionality to fetch new messages for every 5 seconds.
// 2. new messages should be visible on the top.
// 3. New messages should be hilight with different background/text color and previous messages should not be hilighted (Remove color).


const url = "https://jsonplaceholder.typicode.com/comments";
const container = document.getElementById("messages");
let intervalId;
let messages = [];
let index = 0;
async function init() {
  try {
    const res = await fetch(url);
    messages = await res.json();
    intervalId = setInterval(fetchMessages, 5000);
  } catch (err) {
    console.error("Failed to fetch messages", err);
  }
}

function fetchMessages() {
  if (messages.length === 0) return;

  const oldMessages = document.querySelectorAll(".new-message");
  oldMessages.forEach((msg) => msg.classList.remove("new-message"));
  const newMsg = messages[index % messages.length];
  index++;
  const msgElement = document.createElement("div");
  msgElement.classList.add("message", "new-message");
  msgElement.innerText = newMsg.name;
  container.prepend(msgElement);
}
init();
window.addEventListener("beforeunload", () => clearInterval(intervalId));
