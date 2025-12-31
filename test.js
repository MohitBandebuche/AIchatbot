import https from "https";

const API_KEY = "AIzaSyATybz3Pjn7E6v47tKGgNtSoQ_5Xd5sZv4";
const API_URI =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";

async function testGeminiAPI() {
  const requestBody = JSON.stringify({
    contents: [
      {
        role: "user",
        parts: [{ text: "Hello, how are you?" }]
      }
    ]
  });

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(requestBody)
    }
  };

  const req = https.request(`${API_URI}?key=${API_KEY}`, options, (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      try {
        const parsedData = JSON.parse(data);
        console.log("API Response:", parsedData);

        // Extract and log the content of the first candidate
        if (
          parsedData.candidates &&
          parsedData.candidates.length > 0 &&
          parsedData.candidates[0].content
        ) {
          console.log("Generated Content:", parsedData.candidates[0].content);
        } else {
          console.log("No content found in the response.");
        }
      } catch (error) {
        console.error("Error parsing response:", error.message);
      }
    });
  });

  req.on("error", (error) => {
    console.error("Error testing Gemini API:", error.message);
  });

  req.write(requestBody);
  req.end();
}

testGeminiAPI();
