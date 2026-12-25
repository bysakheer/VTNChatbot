const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("message");
const chatBox = document.getElementById("chatBox");

chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const message = messageInput.value.trim();
    if (!message) return;

    const welcome = document.querySelector(".welcome");
    if (welcome) welcome.remove();

    addMessage("user", "You", message);
    messageInput.value = "";

    const loading = addMessage(
        "ai",
        "VioTagNet AI",
        "Thinking..."
    );

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                typeof data.error === "string"
                    ? data.error
                    : "AI response failed."
            );
        }

        loading.textContent = data.reply || "No response received.";

    } catch (error) {
        console.error(error);
        loading.textContent = error.message;
    }
});

function addMessage(type, sender, text) {
    const div = document.createElement("div");
    div.className = `message ${type}`;

    const title = document.createElement("strong");
    title.textContent = sender;

    const content = document.createElement("p");
    content.textContent = text;

    const time = document.createElement("small");
    time.textContent = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    div.appendChild(title);
    div.appendChild(content);
    div.appendChild(time);

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;

    return content;
}

function newChat() {
    chatBox.innerHTML = `
        <div class="welcome">
            <div class="welcome-icon">✦</div>
            <h2>Hello! 👋</h2>
            <p>Welcome to VioTagNet AI.</p>
            <small>Ask anything. Let's start a conversation.</small>
        </div>
    `;
}