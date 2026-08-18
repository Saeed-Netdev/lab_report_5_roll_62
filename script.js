fetch("https://jsonplaceholder.typicode.com/posts")
.then(res => res.json())
.then(data => {
    const postDiv = document.getElementById("posts");
    let postTable = document.createElement("table");
    postTable.innerHTML = `
        <tr>
            <th>User ID</th>
            <th>Post ID</th>
            <th>Title</th>
            <th>Body</th>
        </tr>
    `;
    data.forEach(item => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.userId}</td>
            <td>${item.id}</td>
            <td>${item.title}</td>
            <td>${item.body}</td>
        `;
        postTable.appendChild(tr);
    });
    postDiv.appendChild(postTable);
})
.catch(err => console.error("Failed to fetch posts:", err));

fetch("https://jsonplaceholder.typicode.com/comments")
.then(res => res.json())
.then(data => {
    const commentDiv = document.getElementById("comments");
    let commentTable = document.createElement("table");
    commentTable.innerHTML = `
        <tr>
            <th>Post ID</th>
            <th>Comment ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Body</th>
        </tr>
    `;
    data.forEach(item => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.postId}</td>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>${item.body}</td>
        `;
        commentTable.appendChild(tr);
    });
    commentDiv.appendChild(commentTable);
})
.catch(err => console.error("Failed to fetch comments:", err));