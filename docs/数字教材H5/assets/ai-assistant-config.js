(function () {
  var isLocal = location.protocol === "file:" || location.hostname === "127.0.0.1" || location.hostname === "localhost";
  window.PYAI_ASSISTANT_CONFIG = {
    endpoint: isLocal ? "http://127.0.0.1:8787/api/deepseek-chat" : "https://api.bookpyai.cn/api/deepseek-chat",
    model: "deepseek-chat",
    fallbackAgentUrl: "https://edupyai.cn",
    requestTimeoutMs: 45000
  };
})();
