// There was a sample wireframe given with userId and to-dos list in each card.
// To fetch Todo API and group to-dos by user ID and show the list of to-dos in each user card.
// Apply pagination with Prev and Next buttons.

const url = "https://jsonplaceholder.typicode.com/todos";
const container = document.getElementById("container");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
let groupedTodos = [];
let currentPage = 1;
const cardsPerPage = 3;

async function fetchTodos() {
  const response = await fetch(url);
  const data = await response.json();
  const grouped = groupedByUser(data);
  groupedTodos = Object.entries(grouped);
  renderCards();
}

function groupedByUser(todos) {
  const result = {};
  todos.forEach((todo) => {
    if (!result[todo.userId]) {
      result[todo.userId] = [];
    }
    result[todo.userId].push(todo);
  });
  return result;
}

//[ [userId1, todo1], [userId2, todo1], [userId3, todo3], [userId4, todo4]]

function renderCards() {
  container.innerHTML = "";
  if (groupedTodos.length === 0) {
    container.textContent = "No data available";
    return;
  }
  const start = (currentPage - 1) * cardsPerPage; //0 //3
  const end = start + cardsPerPage; //3 //6
  let pageData = groupedTodos.slice(start, end); // card 0, 1, 2
  pageData.forEach(([userId, todos]) => {
    const card = document.createElement("div");
    card.classList.add("card");
    const title = document.createElement("h3");
    title.innerText = `User ${userId}`;
    card.appendChild(title);
    todos.forEach((todo) => {
      const div = document.createElement("div");
      div.classList.add("todo");
       if(todo.completed){
        div.classList.add("completed");
      }
      div.innerText = todo.title;
      card.appendChild(div);
    });
    container.appendChild(card);
  });
  updateButtons();
}

function updateButtons() {
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage * cardsPerPage >= groupedTodos.length;
}

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderCards();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPage * cardsPerPage < groupedTodos.length) {
    currentPage++;
    renderCards();
  }
});

fetchTodos();
