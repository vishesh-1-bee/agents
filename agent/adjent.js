import "dotenv/config";

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SerpAPI } from "@langchain/community/tools/serpapi";
import { createAgent } from "langchain";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-3.6-flash",
  maxOutputTokens: 2048,
  temperature: 0.7,
  apiKey: process.env.GEMINI_API_KEY,
});

const searchTool = new SerpAPI(
  process.env.SERPAPI_API_KEY,
  {
    location: "India",
    hl: "en",
    gl: "in",
  }
);

const agent = createAgent({
  model,
  tools: [searchTool],
  systemPrompt:
    "You are a helpful research assistant. Use the search tool whenever the user asks about current or recent information.",
});

const result = await agent.invoke({
  messages: [
    {
      role: "user",
      content: "What is the current news about Mahindra?",
    },
  ],
});
//printing the resulr
console.log(
  result.messages[result.messages.length - 1].content
);