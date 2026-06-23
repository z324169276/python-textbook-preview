(function () {
  if (window.__PYAI_ASSISTANT_READY__) return;
  window.__PYAI_ASSISTANT_READY__ = true;

  const defaultConfig = {
    endpoint: "",
    backupEndpoint: "",
    provider: "coze",
    fallbackAgentUrl: "https://edupyai.cn",
    requestTimeoutMs: 45000
  };
  const config = Object.assign(defaultConfig, window.PYAI_ASSISTANT_CONFIG || {});

  function safeText(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function formatInlineText(text) {
    const source = String(text == null ? "" : text).replace(/\r\n/g, "\n");
    return source.split(/(`[^`]+`)/g).map(token => {
      if (!token) return "";
      if (/^`[^`]+`$/.test(token)) {
        return `<code>${safeText(token.slice(1, -1))}</code>`;
      }
      const cleaned = token
        .replace(/(^|\n)\s{0,3}#{1,6}\s+/g, "$1")
        .replace(/(^|\n)\s{0,3}>\s?/g, "$1")
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "$1")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
        .replace(/(?:\*\*|__)(.+?)(?:\*\*|__)/g, "$1")
        .replace(/(?:\*|_)([^*_]+?)(?:\*|_)/g, "$1")
        .replace(/~~(.+?)~~/g, "$1")
        .replace(/^[*-]\s+/gm, "");
      return safeText(cleaned);
    }).join("");
  }

  function normalizeAssistantText(content) {
    let text = String(content == null ? "" : content).replace(/\r\n/g, "\n");
    text = text.replace(/```/g, "\n\n```");
    text = text.replace(/(?<!\n)(#{3,4}\s*)/g, "\n\n$1");
    text = text.replace(/(?<!\n)(总结：|提示：|建议：|结论：|思路：)/g, "\n\n$1");
    text = text.replace(/[ \t]+\n/g, "\n").replace(/\n[ \t]+/g, "\n");
    text = text.replace(/(\d)\s+\./g, "$1.");
    text = text.replace(/^####\s*/gm, "### ");
    text = text.replace(/(?<!\n)(\d+\.\s)/g, "\n\n$1");
    text = text.replace(/\s+(?=#+\s)/g, "\n");
    text = text.replace(/\s+(?=#+)/g, "\n");
    text = text.replace(/\s+(?=\d+\.\s)/g, "\n\n");
    text = text.replace(/\s+(?=[-*]\s)/g, "\n");
    text = text.replace(/\s*---\s*/g, "\n\n---\n\n");
    text = text.replace(/([^\x00-\x7F])\s+(?=[^\x00-\x7F])/g, "$1");
    text = text.replace(/([\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])/g, "$1");
    text = text.replace(/([\u4e00-\u9fff])\s+([，。！？；：、）》】])/g, "$1$2");
    text = text.replace(/([（《【])\s+([\u4e00-\u9fff])/g, "$1$2");
    text = text.replace(/([\u4e00-\u9fff])\s+([#*~`(])/g, "$1$2");
    text = text.replace(/([#*~`)])\s+([\u4e00-\u9fff])/g, "$1$2");
    text = text.replace(/([A-Za-z0-9])\s+(?=[，。！？；：、])/g, "$1");
    text = text.replace(/[ \t]{2,}/g, " ");
    return text.trim();
  }

  function splitCodeBlocks(source) {
    const parts = [];
    const regex = /```([a-zA-Z0-9_-]+)?\n?([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(source)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: "text", value: source.slice(lastIndex, match.index) });
      }
      parts.push({
        type: "code",
        lang: (match[1] || "").trim(),
        value: String(match[2] || "").replace(/^\n+|\n+$/g, "")
      });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < source.length) {
      parts.push({ type: "text", value: source.slice(lastIndex) });
    }
    return parts.filter(part => part.value && part.value.trim());
  }

  function renderTextBlocks(source) {
    const blocks = source.split(/\n{2,}/).map(block => block.trim()).filter(Boolean);
    const html = [];

    function stripLineMarker(line) {
      return line.replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, "");
    }

    function renderParagraphs(text) {
      const normalized = String(text || "").replace(/\s*\n\s*/g, " ").replace(/[ \t]{2,}/g, " ").trim();
      if (!normalized) return [];

      const sentences = normalized
        .replace(/([。！？；!?;])(?=[^\s])/g, "$1\n")
        .split(/\n+/)
        .map(part => part.trim())
        .filter(Boolean);

      if (sentences.length < 2 || normalized.length < 36) {
        return [`<p>${formatInlineText(normalized)}</p>`];
      }

      const merged = [];
      for (const sentence of sentences) {
        if (!merged.length) {
          merged.push(sentence);
          continue;
        }
        if (sentence.length <= 12 && merged[merged.length - 1].length <= 28) {
          merged[merged.length - 1] += sentence;
          continue;
        }
        merged.push(sentence);
      }

      return merged.map(part => `<p>${formatInlineText(part)}</p>`);
    }

    for (const block of blocks) {
      const lines = block.split("\n").map(line => line.trim()).filter(Boolean);
      if (!lines.length) continue;

      const normalizedLines = lines.map(line => line.replace(/^####\s*/, "### "));
      const orderedCandidates = normalizedLines.filter(line => /^\d+\.\s+/.test(line));
      if (orderedCandidates.length >= 2) {
        html.push("<ol class=\"pyai-rich-list ordered\">" + orderedCandidates.map(line => `<li>${formatInlineText(line.replace(/^\d+\.\s+/, ""))}</li>`).join("") + "</ol>");
        continue;
      }

      const ordered = normalizedLines.every(line => /^\d+\.\s+/.test(line));
      if (ordered) {
        html.push("<ol class=\"pyai-rich-list ordered\">" + normalizedLines.map(line => `<li>${formatInlineText(line.replace(/^\d+\.\s+/, ""))}</li>`).join("") + "</ol>");
        continue;
      }

      const unordered = normalizedLines.every(line => /^[-*]\s+/.test(line));
      if (unordered) {
        html.push("<ul class=\"pyai-rich-list unordered\">" + normalizedLines.map(line => `<li>${formatInlineText(line.replace(/^[-*]\s+/, ""))}</li>`).join("") + "</ul>");
        continue;
      }

      if (/^#{1,3}\s+/.test(normalizedLines[0])) {
        const title = normalizedLines[0].replace(/^#{1,3}\s+/, "");
        const rest = normalizedLines.slice(1);
        const restHtml = renderParagraphs(rest.map(stripLineMarker).join(" ")).join("");
        html.push(`<div class="pyai-rich-card"><div class="pyai-rich-title">${formatInlineText(title)}</div>${restHtml}</div>`);
        continue;
      }

      if (/^(总结|提示|建议|结论|思路)[:：]/.test(normalizedLines[0])) {
        html.push(`<div class="pyai-rich-note">${formatInlineText(normalizedLines.join(" "))}</div>`);
        continue;
      }

      if (normalizedLines[0] === "---") {
        html.push("<hr class=\"pyai-rich-divider\">");
        continue;
      }

      html.push(...renderParagraphs(normalizedLines.map(stripLineMarker).join(" ")));
    }

    return html.join("");
  }

  function formatAssistantMessage(content) {
    const source = normalizeAssistantText(content);
    if (!source) return "";
    const html = [];
    const sections = splitCodeBlocks(source);

    for (const part of sections) {
      if (part.type === "code") {
        const lang = part.lang ? `<div class="pyai-code-lang">${safeText(part.lang)}</div>` : "";
        html.push(`<div class="pyai-code-block">${lang}<pre><code>${safeText(part.value)}</code></pre></div>`);
        continue;
      }
      html.push(renderTextBlocks(part.value));
    }

    return html.join("");
  }

  function renderMessageBody(msg) {
    if (msg.role === "assistant") return formatAssistantMessage(msg.content);
    return safeText(msg.content);
  }

  function isLocalAssistantEndpoint(endpoint) {
    return /^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\//i.test(String(endpoint || "").trim());
  }

  function getAssistantEndpointCandidates(currentConfig) {
    const endpoints = [];
    const primary = String(currentConfig?.endpoint || "").trim();
    const backup = String(currentConfig?.backupEndpoint || "").trim();

    if (primary) endpoints.push(primary);
    if (backup && backup !== primary && isLocalAssistantEndpoint(primary)) endpoints.push(backup);

    return endpoints;
  }

  function pageContext() {
    let data = {};
    try {
      if (typeof pageData !== "undefined") data = pageData || {};
    } catch (_) {
      data = {};
    }
    const title = data.point || document.title || "Python 数字教材";
    const week = data.week ? `第 ${String(data.week).padStart(2, "0")} 周` : "任务中心";
    const project = data.bigProject?.name || data.weekData?.situation || data.topic || "校园数字服务开发任务";
    const role = data.bigProject?.role || "项目学习者";
    const focus = data.weekData?.focus || data.point || "Python 项目实践";
    const difficulty = data.weekData?.difficulty || "";
    const practice = data.weekData?.practice || data.bigProject?.mission || data.point || "";
    const code = data.lessons?.[0]?.code || "";
    return {
      title,
      week,
      project,
      role,
      focus,
      difficulty,
      practice,
      url: location.href,
      pageTitle: document.title,
      code
    };
  }

  const context = pageContext();
  const storageKey = `pyai-chat-v2:${location.pathname}`;
  const root = document.createElement("div");
  root.className = "pyai-root";
  root.innerHTML = `
    <button class="pyai-launcher" type="button" aria-label="打开 AI 学习助手">
      <span class="pyai-launcher-label">AI</span>
    </button>
    <section class="pyai-panel" aria-label="AI 学习助手对话框">
      <header class="pyai-head">
        <div class="pyai-title">
          <strong>AI 学习助手</strong>
          <span>${safeText(context.title)}</span>
        </div>
        <button class="pyai-icon-btn" type="button" data-pyai-close aria-label="关闭对话框">×</button>
      </header>
      <div class="pyai-messages" data-pyai-messages></div>
      <form class="pyai-composer" data-pyai-form>
        <div class="pyai-input-row">
          <textarea class="pyai-input" data-pyai-input rows="2" placeholder="输入问题，按 Ctrl+Enter 发送"></textarea>
          <button class="pyai-send" type="submit">发送</button>
        </div>
      </form>
    </section>
  `;
  document.body.appendChild(root);

  const launcher = root.querySelector(".pyai-launcher");
  const messagesBox = root.querySelector("[data-pyai-messages]");
  const form = root.querySelector("[data-pyai-form]");
  const input = root.querySelector("[data-pyai-input]");
  const send = root.querySelector(".pyai-send");

  function loadHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(saved) ? saved.slice(-12) : [];
    } catch (_) {
      return [];
    }
  }

  let history = loadHistory();
  if (!history.length) {
    history = [{
      role: "assistant",
      content: `你好，我是 AI 学习助手。\n你可以直接问本页知识点、代码报错或练习思路。`
    }];
  }

  function saveHistory() {
    localStorage.setItem(storageKey, JSON.stringify(history.slice(-12)));
  }

  function renderMessages() {
    messagesBox.innerHTML = history.map(msg => `
      <div class="pyai-msg ${msg.role === "user" ? "user" : "assistant"}">
        <div class="pyai-msg-body">${renderMessageBody(msg)}</div>
      </div>
    `).join("");
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function addMessage(role, content) {
    history.push({ role, content });
    saveHistory();
    renderMessages();
  }

  function openPanel() {
    root.classList.add("is-open");
    root.classList.remove("is-folded");
    setTimeout(() => input.focus(), 80);
  }

  launcher.addEventListener("click", openPanel);
  root.querySelector("[data-pyai-close]").addEventListener("click", () => root.classList.remove("is-open", "is-folded"));

  async function askAiAgent(question) {
    if (!config.endpoint) {
      throw new Error("AI 服务地址尚未配置。请先部署扣子智能体后端代理，并在 ai-assistant-config.js 中填写 endpoint。");
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Number(config.requestTimeoutMs || 45000));
    try {
      const endpoints = getAssistantEndpointCandidates(config);
      const payload = JSON.stringify({
        provider: config.provider || "coze",
        question,
        context,
        messages: history.filter(x => x.role === "user" || x.role === "assistant").slice(-8)
      });
      let lastError = null;

      for (const endpoint of endpoints) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload,
            signal: controller.signal
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || `AI 服务返回 ${res.status}`);
          return data.answer || data.content || "我已收到问题，但服务没有返回有效内容。";
        } catch (error) {
          lastError = error;
          const canRetryWithBackup = endpoint !== endpoints[endpoints.length - 1] && isLocalAssistantEndpoint(endpoint);
          if (!canRetryWithBackup) throw error;
        }
      }

      throw lastError || new Error("AI 服务暂不可用。");
    } finally {
      clearTimeout(timer);
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    addMessage("user", question);
    send.disabled = true;
    const waiting = { role: "assistant", content: "正在结合当前页面思考，请稍候..." };
    history.push(waiting);
    renderMessages();
    try {
      waiting.content = normalizeAssistantText(await askAiAgent(question));
    } catch (error) {
      const isOnlinePreview = /(^|\.)bookpyai\.cn$/i.test(location.hostname);
      const reason = isOnlinePreview
        ? "专家预览版的在线 AI 对话服务正在部署，当前页面已保留完整入口和上下文能力。"
        : `原因：${error.message}`;
      waiting.content = `暂时无法连接 AI 服务，但教材页面本身仍可继续学习，无需登录。\n${reason}\n你可以先打开 Python 学习智能体网站 edupyai.cn，或联系教师检查扣子智能体后端代理是否已启动。`;
    } finally {
      send.disabled = false;
      saveHistory();
      renderMessages();
    }
  });

  renderMessages();
})();
