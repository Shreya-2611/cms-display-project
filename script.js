let editIndex = -1;

function getMessages() {
    return JSON.parse(localStorage.getItem("messages")) || [];
}

function saveMessages(messages) {
    localStorage.setItem("messages", JSON.stringify(messages));
}

function addMessage() {
    let msg = document.getElementById("messageInput").value;
    if(msg.trim() === "") return alert("Enter a message!");

    let messages = getMessages();

    if(editIndex === -1) {
        // Add new message
        messages.push(msg);
    } else {
        // Update existing message
        messages[editIndex] = msg;
        editIndex = -1;
        document.getElementById("saveBtn").innerText = "Add Message";
    }

    saveMessages(messages);
    document.getElementById("messageInput").value = "";
    loadMessages();
}

function loadMessages() {
    let messages = getMessages();
    let list = document.getElementById("messageList");

    if(!list) return; 

    list.innerHTML = "";
    messages.forEach((msg, index) => {
        list.innerHTML += `
            <div class="message-card">
                ${msg}
                <br><br>
                <button onclick="startEdit(${index})">Edit</button>
                <button onclick="deleteMessage(${index})">Delete</button>
            </div>`;
    });
}

function startEdit(index) {
    let messages = getMessages();
    document.getElementById("messageInput").value = messages[index];
    editIndex = index;
    document.getElementById("saveBtn").innerText = "Update Message";
}

function deleteMessage(index) {
    let messages = getMessages();
    messages.splice(index, 1);
    saveMessages(messages);
    loadMessages();
}

function startDisplay() {
    let display = document.getElementById("displayArea");
    if(!display) return;

    let messages = getMessages();
    if(messages.length === 0) {
        display.innerHTML = "No messages available";
        return;
    }

    let i = 0;
    setInterval(() => {
        display.innerHTML = messages[i];
        i = (i + 1) % messages.length;
    }, 3000);
}

window.onload = function() {
    loadMessages();
    startDisplay();
}