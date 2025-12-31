let promptInput = document.querySelector("#prompt");
let submit = document.querySelector("#submit");
let chatContainer = document.querySelector(".chat-container");
let imagebtn = document.querySelector("#image");
let image = document.querySelector("#image img");
let imageinput = document.querySelector("#image input"); // must exist in HTML
const API_URI =
"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";
const API_KEY = GEMINI_API_KEY; // Replace with your actual API key

let user = {
  message: null,
  file: {
    mime_type: null,
    data: null
  }
};

async function sendMessage(message) {
  try {
    const response = await fetch(API_URI, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY
      },
      body: JSON.stringify({
        contents: [
          { role: "user", parts: [{ text: message }] }
        ]
      })
    });

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

    console.log("Gemini says:", reply);
    return reply;
  } catch (error) {
    console.error("Error:", error);
    return "Error occurred!";
  }
}

async function generateResponse(aiChatBox) {
  try {
    const response = await fetch(API_URI, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: user.message },
              ...(user.file?.data ? [{ inline_data: user.file }] : [])
            ]
          }
        ]
      })
    });

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

    console.log("Gemini says:", reply);
    aiChatBox.querySelector(".ai-chat-area").innerHTML = reply;

   
    if (user.file?.data) {
      imagebtn.innerHTML = `<img src="imgg.svg" alt="upload" />`; 
      user.file = { mime_type: null, data: null }; // reset properly
    }
  } catch (error) {
    console.error("Error:", error);
    aiChatBox.querySelector(".ai-chat-area").innerHTML = "Error occurred!";
  }

  scrollToBottom();
}

function createChatBox(html, className) {
  let div = document.createElement("div");
  div.innerHTML = html;
  div.classList.add(className);
  return div;
}

function scrollToBottom() {
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function handlechatResponse(userMessage) {
  user.message = userMessage;
  let html = `
    <img src="user.png" id="userImage" alt="userImage" width="30" height="30">
    <div class="user-chat-area">
      ${user.message}
      ${user.file?.data ? 
        `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" />` 
        : ""
      }
    </div>
  `;
  promptInput.value = "";
  let userChatBox = createChatBox(html, "user-chat-box");
  chatContainer.appendChild(userChatBox);
  scrollToBottom();

  setTimeout(() => {
    let html = `
      <img src="ai.png" id="aiImage" alt="aiImage" width="37" height="37">
      <div class="ai-chat-area">
        <img src="Load.webp" alt="" class="load" width="50px">
      </div>
    `;
    let aiChatBox = createChatBox(html, "ai-chat-box");
    chatContainer.appendChild(aiChatBox);
    scrollToBottom();
    generateResponse(aiChatBox);
  }, 100);
}

promptInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (promptInput.value.trim() !== "" || user.file?.data)) {
    handlechatResponse(promptInput.value);
  }
});
submit.addEventListener("click", () => {
  if (promptInput.value.trim() !== "" || user.file?.data) {
    handlechatResponse(promptInput.value);
  }
});
imageinput.addEventListener("change", () => {
  const file = imageinput.files[0];
  if (!file) return;

  let reader = new FileReader();

  reader.onload = (e) => {
    let base64string = e.target.result.split(",")[1];
    user.file = {
      mime_type: file.type,
      data: base64string
    };

   
    let img = document.createElement("img");
    img.src = `data:${user.file.mime_type};base64,${user.file.data}`;
    img.classList.add("chooseimg");

    imagebtn.innerHTML = "";
    imagebtn.appendChild(img);
  };

  reader.readAsDataURL(file);
});

imagebtn.addEventListener("click", () => {
  imageinput.click();
});