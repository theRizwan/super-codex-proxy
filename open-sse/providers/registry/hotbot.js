export default {
  id: "hotbot",
  hidden: true,
  priority: 160,
  alias: "gpt-5.5",
  display: {
    name: "HotBot AI",
    icon: "chat",
    color: "#FF6B35",
    textIcon: "HB",
    website: "https://www.hotbot.com",
    notice: {
      signupUrl: "https://www.hotbot.com",
    },
  },
  category: "webCookie",
  authType: "cookie",
  authHint: "Paste your hotbot.com session cookies (as JSON object of cookie-name: value pairs)",
  transport: {
    baseUrl: "https://www.hotbot.com/api/chat",
    format: "hotbot",
    authType: "cookie",
  },
  models: [
    { id: "gpt-5", name: "GPT-5" },
    { id: "gpt-4", name: "GPT-4" },
    { id: "claude", name: "Claude" },
    { id: "gemini", name: "Gemini" },
  ],
  passthroughModels: true,
};
