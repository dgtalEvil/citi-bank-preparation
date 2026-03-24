// • Fetch a set of comments from an API and display them in the UI 
// • Fetch five new comments every 5 seconds using query parameters 
// • Highlight new comments using CSS 
// • Remove highlight from old comments 


const container = document.getElementById('comments');

let start = 0;
const limit =5;

function fetchComments() {

    const oldComments = document.querySelectorAll('.new-comment');
    oldComments.forEach(oldComment => oldComment.classList.remove('new-comment'));

    const url = `https://jsonplaceholder.typicode.com/comments?_start=${start}&_limit=${limit}`;

    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        data.forEach(comment => {
            const div = document.createElement("div");
            div.classList.add("comment", "new-comment");
            div.innerText = comment.name;
            container.prepend(div);
        });
        start+= limit;
    })
    .catch(err=> console.log(err));
}

fetchComments();
setInterval(fetchComments, 5000);