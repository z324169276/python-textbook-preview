(function () {
  var isLocal = location.protocol === "file:" || location.hostname === "127.0.0.1" || location.hostname === "localhost";
  window.PYAI_ASSISTANT_CONFIG = {
    endpoint: isLocal ? "http://127.0.0.1:8787/api/ai/chat" : "https://api.bookpyai.cn/api/ai/chat",
    backupEndpoint: isLocal ? "https://api.bookpyai.cn/api/ai/chat" : "",
    provider: "coze",
    fallbackAgentUrl: "https://edupyai.cn",
    requestTimeoutMs: 45000
  };
})();
