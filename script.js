const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const loading = document.getElementById("loading");
const sendButton = document.getElementById("sendButton");
const welcome = document.getElementById("welcome");

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className =
    sender === "user"
      ? "message user-message"
      : "message ai-message";

  message.textContent = text;
  chatMessages.appendChild(message);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const question = userInput.value.trim();

  if (!question) return;

  welcome.style.display = "none";

  addMessage(question, "user");

  userInput.value = "";
  loading.hidden = false;
  sendButton.disabled = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: question
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Terjadi kesalahan.");
    }

    addMessage(data.reply, "ai");

  } catch (error) {
    addMessage(
      "Maaf, terjadi kesalahan: " + error.message,
      "ai"
    );
  } finally {
    loading.hidden = true;
    sendButton.disabled = false;
    userInput.focus();
  }
});
