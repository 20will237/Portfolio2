


//const apiKey = "AIzaSyDao6QVg4Gk4Wz1GZ2OJPZ-cd0tVlC3lHw";

// See https://developers.google.com/apps-script/guides/properties
// for instructions on how to set the API key.
//const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
/*
function main(prompt) {
  const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 65536,
    responseMimeType: 'text/plain',
  };

  const data = {
    generationConfig,
    contents: [
      {
        role: 'user',
        parts: [
          { text: prompt},
        ],
      },
    ],
  };

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro-preview-05-06:generateContent?key=${apiKey}`;
  const options = {
    method: 'POST',
    contentType: 'application/json',
    payload: JSON.stringify(data)
  };

  const response = UrlFetchApp.fetch(url, options);
  console.log(response.getContentText());
}

export default main;
*/

// gemeni.js
//const apiKey = "AIzaSyDao6QVg4Gk4Wz1GZ2OJPZ-cd0tVlC3lHw";
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

async function geminiMain(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

  const data = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const json = await res.json();
    console.log("Gemini API Response:", json); // 👈 Add this for debugging

    return json?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
  } catch (error) {
    console.error("Error fetching response:", error);
    return "Error fetching response.";
  }
}

export default geminiMain;
