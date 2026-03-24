// 3. JavaScript Task (Plain JavaScript):

// • Fetch data from an API using plain JavaScript
// • Group the fetched data by ID
// • Display the grouped data on the UI in card format

const container = document.getElementById("container");
const url = "https://jsonplaceholder.typicode.com/posts";

async function fetchPosts() {
  try {
    container.innerText = "Loading...";
    const res = await fetch(url);
    const data = await res.json();
    const groupedData = groupById(data);
    displayCards(groupedData);
  } catch (error) {
    console.error("Error fetching posts", error);
    container.innerText = "Failed to load data";
  }
}


function groupById(posts) {
  return posts.reduce((acc, post) => {
    if (!acc[post.userId]) {
      acc[post.userId] = [];
    }
    acc[post.userId].push(post);
    return acc;
  }, {});
}

function displayCards(groupedData) {
  for (let userId in groupedData) {
    const card = document.createElement("div");
    card.classList.add("card");
    const title = document.createElement("h3");
    title.innerText = `User Id:${userId}`;
    card.appendChild(title);
    groupedData[userId].forEach((post) => {
      const postDiv = document.createElement("div");
      postDiv.classList.add("post");
      postDiv.innerText = post.title;
      card.appendChild(postDiv);
    });
    container.appendChild(card);
  }
}

fetchPosts();
