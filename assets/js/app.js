var cl = console.log;

const commentForm = document.getElementById("commentForm")
const commentContainer = document.getElementById("commentContainer")

const nameControl = document.getElementById("name")
const emailControl = document.getElementById("email")
const bodyControl = document.getElementById("body")

const addcomments = document.getElementById("addcomments")
const updatecomments = document.getElementById("updatecomments")

const url = "https://jsonplaceholder.typicode.com/comments"

let commentsArr = []
let editId = null


// GET functionality
function getComments(){

let xhr = new XMLHttpRequest()

xhr.open("GET",url)

xhr.onload = function(){

commentsArr = JSON.parse(xhr.response).slice(0,50)

renderTable()

}

xhr.send()

}

getComments()


// ADD / UPDATE
updatecomments.addEventListener("click", function(){

let obj = {

id : editId,
name : nameControl.value,
email : emailControl.value,
body : bodyControl.value

}

let index = commentsArr.findIndex(c => c.id == editId)

commentsArr[index] = obj

renderTable()

commentForm.reset()

editId = null

addcomments.classList.remove("d-none")
updatecomments.classList.add("d-none")

Swal.fire({
icon: "success",
title: "Updated!",
text: "Comment updated successfully"
})

})

// RENDER TABLE
function renderTable(){

let data = ""

commentsArr.forEach(comment => {

data += `

<tr>

<td>${comment.id}</td>
<td>${comment.name}</td>
<td>${comment.email}</td>
<td>${comment.body}</td>

<td>

<button class="btn btn-primary btn-sm" onclick="editComment(${comment.id})">
Edit
</button>

<button class="btn btn-danger btn-sm mt-5" onclick="deleteComment(${comment.id})">
Delete
</button>

</td>

</tr>

`

})

commentContainer.innerHTML = data

}


// DELETE functionality 
function deleteComment(id){

Swal.fire({
title: "Are you sure?",
text: "You want to delete this comment!",
icon: "warning",
showCancelButton: true,
confirmButtonText: "Yes, Delete it"
}).then((result)=>{

if(result.isConfirmed){

commentsArr = commentsArr.filter(c => c.id != id)

renderTable()

Swal.fire(
"Deleted!",
"Comment deleted successfully",
"success"
)

}

})

}


// EDIT functionality
function editComment(id){

let comment = commentsArr.find(c => c.id == id)

nameControl.value = comment.name
emailControl.value = comment.email
bodyControl.value = comment.body

editId = id
addcomments.classList.add("d-none")
updatecomments.classList.remove("d-none")

}