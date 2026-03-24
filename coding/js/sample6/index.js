// Use plain JavaScript to fetch a set of comments and display in UI (Endpoint URL will be provided).
// Next, fetch five new comments every 5 seconds (query param to fetch new comments will be provided).
// New comments should be highlighted using CSS and old comments highlight should be removed.

const container = document.getElementById("container");
let start = 0;
const initialLimit = 20;
const pollLimit = 5;

const seen = new Set();

function renderComments(data, highlight = false) {
  if (highlight) {
    const oldComments = document.querySelectorAll(".new-comment");
    oldComments.forEach((comment) => comment.classList.remove("new-comment"));
  }

  data.forEach((comment) => {
    if (seen.has(comment.id)) return;
    seen.add(comment.id);
    const div = document.createElement("div");
    if (highlight) {
      div.classList.add("new-comment");
    }
    div.innerText = comment.name;
    container.prepend(div);
  });
}

async function initialLoad() {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/comments?_start=${start}&_limit=${initialLimit}`,
  );
  const data = await res.json();
  renderComments(data);
  start += initialLimit;
}

async function fetchNewComments() {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/comments?_start=${start}&_limit=${pollLimit}`,
  );
  const data = await res.json();
  renderComments(data, true);
  start += pollLimit;
}

let intervalId;
window.addEventListener("load", async () => {
  await initialLoad();
  intervalId = setInterval(fetchNewComments, 5000);
});

window.addEventListener("beforeunload", () => clearInterval(intervalId));
