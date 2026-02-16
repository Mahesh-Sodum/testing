// // When connected
    // socket.on("connect", () => {
    //     console.log("Connected with ID:", socket.id);
    // });

    // // Welcome message from server
    // socket.on("welcome", (msg) => {
    //     console.log("Server:", msg);
    // });

    // // Receive chat messages
    // socket.on("chat-message", (message) => {
    //     const li = document.createElement("li");
    //     li.innerText = message;
    //     document.getElementById("messages").appendChild(li);
    // });

    // // Send message
    // function sendMessage() {
    //     const input = document.getElementById("msg");
    //     const message = input.value.trim();

    //     if (message === "") return;

    //     socket.emit("chat-message", message);

    //     input.value = "";
    // }