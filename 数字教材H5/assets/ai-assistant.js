(function () {
  if (window.__PYAI_ASSISTANT_READY__) return;
  window.__PYAI_ASSISTANT_READY__ = true;

  const defaultConfig = {
    endpoint: "",
    model: "deepseek-chat",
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
  const storageKey = `pyai-chat:${location.pathname}`;
  const root = document.createElement("div");
  root.className = "pyai-root";
  root.innerHTML = `
    <button class="pyai-launcher" type="button" aria-label="打开 AI 学习助手">
      <span class="pyai-robot" aria-hidden="true">
        <span class="pyai-robot-face"><span></span><span></span></span>
      </span>
      <span class="pyai-launcher-label">AI</span>
    </button>
    <section class="pyai-panel" aria-label="AI 学习助手对话框">
      <header class="pyai-head">
        <div class="pyai-avatar">AI</div>
        <div class="pyai-title">
          <strong>AI 学习助手</strong>
          <span>DeepSeek · 结合当前 H5 页面答疑</span>
        </div>
        <div class="pyai-head-actions">
          <button class="pyai-icon-btn" type="button" data-pyai-fold aria-label="折叠对话框">—</button>
          <button class="pyai-icon-btn" type="button" data-pyai-close aria-label="关闭对话框">×</button>
        </div>
      </header>
      <div class="pyai-context">
        <div class="pyai-context-row">
          <span class="pyai-chip">${safeText(context.week)}</span>
          <span class="pyai-chip">${safeText(context.project)}</span>
          <span class="pyai-chip">${safeText(context.role)}</span>
          <span class="pyai-chip">${safeText(context.focus)}</span>
        </div>
        <div class="pyai-quick">
          <button type="button" data-pyai-prompt="请用中职学生容易理解的话讲解本页知识点，并结合当前项目情境举例。">讲解本页知识点</button>
          <button type="button" data-pyai-prompt="请根据本页代码设计一个调试提示，不要直接给完整答案，先引导我定位问题。">帮我调试代码</button>
          <button type="button" data-pyai-prompt="请把本页项目任务拆成“需求、数据、步骤、验收证据”四部分，并给我一个完成顺序。">拆解项目任务</button>
          <button type="button" data-pyai-prompt="请围绕本页项目任务，给我 3 个由易到难的练习建议。">生成练习建议</button>
          <button type="button" data-pyai-prompt="请根据本页学习目标，列出我需要提交的学习证据，并说明每一项证据怎样算合格。">检查学习证据</button>
          <button type="button" data-pyai-prompt="请指出本页知识点最容易出错的地方，并给出检查清单。">易错点检查</button>
        </div>
      </div>
      <div class="pyai-messages" data-pyai-messages></div>
      <form class="pyai-composer" data-pyai-form>
        <div class="pyai-input-row">
          <textarea class="pyai-input" data-pyai-input rows="2" placeholder="输入你的问题，例如：这段 if 判断为什么要先判断高积分？"></textarea>
          <button class="pyai-send" type="submit">发送</button>
        </div>
        <div class="pyai-footnote">助手会结合当前页面、项目任务和代码片段回答。服务异常时可打开 <a href="${safeText(config.fallbackAgentUrl)}" target="_blank" rel="noopener">Python 学习智能体网站</a>。</div>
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
      content: `你好，我是本页 AI 学习助手。\n当前任务：${context.title}\n项目角色：${context.role}\n你可以问我知识点、代码调试、项目任务或练习思路。我会先引导你分析，再给提示。`
    }];
  }

  function saveHistory() {
    localStorage.setItem(storageKey, JSON.stringify(history.slice(-12)));
  }

  function renderMessages() {
    messagesBox.innerHTML = history.map(msg => `
      <div class="pyai-msg ${msg.role === "user" ? "user" : "assistant"}">
        <div class="pyai-msg-body">${safeText(msg.content)}</div>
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
  root.querySelector("[data-pyai-fold]").addEventListener("click", () => root.classList.toggle("is-folded"));
  root.querySelectorAll("[data-pyai-prompt]").forEach(btn => btn.addEventListener("click", () => {
    openPanel();
    input.value = btn.dataset.pyaiPrompt || "";
    input.focus();
  }));

  async function askDeepSeek(question) {
    if (!config.endpoint) {
      throw new Error("AI 服务地址尚未配置。请先部署 DeepSeek 后端代理，并在 ai-assistant-config.js 中填写 endpoint。");
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Number(config.requestTimeoutMs || 45000));
    try {
      const res = await fetch(config.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: config.model,
          question,
          context,
          messages: history.filter(x => x.role === "user" || x.role === "assistant").slice(-8)
        }),
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `AI 服务返回 ${res.status}`);
      return data.answer || data.content || "我已收到问题，但服务没有返回有效内容。";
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
      waiting.content = await askDeepSeek(question);
    } catch (error) {
      const isOnlinePreview = /(^|\.)bookpyai\.cn$/i.test(location.hostname);
      const reason = isOnlinePreview
        ? "专家预览版的在线 AI 对话服务正在部署，当前页面已保留完整入口和上下文能力。"
        : `原因：${error.message}`;
      waiting.content = `暂时无法连接 AI 服务。\n${reason}\n你可以先打开 Python 学习智能体网站 edupyai.cn，或联系教师检查 DeepSeek 后端代理是否已启动。`;
    } finally {
      send.disabled = false;
      saveHistory();
      renderMessages();
    }
  });

  renderMessages();
})();
