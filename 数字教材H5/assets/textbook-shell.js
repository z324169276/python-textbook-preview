import { BOOK_CONTENT, BOOK_META, BOOK_TOC } from "./lesson-data.js";
import { WEEK_RESOURCES } from "./teaching-resources.js";

const CODE_MANUAL_URL = "全书代码汇总手册_markdown代码格式.md";
const TOC_EXPANDED_STORAGE_KEY = "readerTocExpanded";
const HIDDEN_TOC_TITLE_PATTERNS = [
  /^教材内容$/,
  /^1\.单元内容安排[:：]?$/,
  /^内容结构设计[:：]?$/,
  /^模块[:：]环节[:：]功能定位与设计理念$/,
  /^通过中括号“\[\s*\]”创建列表$/,
  /^通过list\(\s*\)函数创建列表$/,
  /^访问整个列表内容$/,
  /^访问列表部分内容$/,
  /^添加元素$/,
  /^修改元素$/,
  /^删除元素$/,
  /^通过大括号“\{\s*\}”创建字典$/,
  /^通过dict\(\)函数创建字典$/,
  /^遍历字典$/,
  /^使用键获取对应值$/,
  /^使用get\(\)方法获取值$/,
  /^使用大括号“\{\s*\}”创建集合$/,
  /^使用set\(\)函数创建集合$/,
  /^删除集合元素$/,
  /^使用小括号“\(\s*\)”创建元组$/,
  /^使用tuple\(\)函数创建元组$/,
  /^访问整个元组内容$/,
  /^访问元组部分内容$/,
  /^循环访问$/,
  /^文件路径$/,
  /^模式$/,
  /^编码$/,
  /^read\(\)方法$/,
  /^readline\(\)方法$/,
  /^readlines\(\)方法$/,
  /^write\(\)方法$/,
  /^writelines\(\)方法$/,
  /^文件的重命名$/,
  /^文件的复制$/,
  /^文件的移动$/,
  /^文件的删除$/,
  /^目录的创建$/,
  /^目录的删除$/,
  /^AI小助手[:：]?$/,
  /^小提示[:：]?$/,
  /^想一想[:：]?$/,
  /^练一练[:：]?$/,
  /^做一做[:：]?$/,
  /^试一试[:：]?$/,
  /^学生：/,
  /^\d+\.\s*(分析问题|设计算法|编写程序(?:（[^）]+）)?)$/,
  /^实现工资智能计算功能后，/,
  /^(系统描述|系统功能|信息结构|用户信息结构|系统能力|错误处理|系统解析|用户登录信息的保存|AI智能测评)$/,
  /^模块\d+(?:-\d+)?\s/
];

const MANUAL_CODE_SECTION_ALIASES = {
  "理解程序设计": ["1.1理解程序设计"],
  "基础语法元素": [
    "2.1基础语法元素",
    "常量",
    "变量",
    "标识符与关键字",
    "关键字",
    "算术运算符",
    "赋值运算符",
    "比较运算符",
    "运算符的优先级"
  ],
  "基本数据类型与函数": [
    "2.2基本数据类型与函数",
    "整型（int）",
    "浮点型（float）",
    "字符串（str）",
    "常用转义字符",
    "格式化字符串",
    "布尔型（bool）",
    "输入函数 input()",
    "输出函数 print()",
    "常用内置函数"
  ],
  "基本数据类型": ["整型（int）", "浮点型（float）", "字符串（str）", "布尔型（bool）"],
  "字符串（str）": ["常用转义字符", "格式化字符串", "f-string"],
  "输入/输出函数": ["输入函数 input()", "输出函数 print()", "format()方法"],
  "列表的应用": ["通过中括号“[]”创建列表", "通过list()函数创建列表", "访问列表内容", "修改列表元素", "删除列表元素"],
  "字典的操作": ["通过大括号“{}”创建字典", "通过dict()函数创建字典", "访问字典", "更新字典", "删除字典元素"],
  "集合的运用": ["通过大括号“{}”创建集合", "通过set()函数创建集合", "集合的访问", "集合的操作", "集合的运算"],
  "元组的特性": ["通过小括号“()”创建元组", "通过tuple()函数创建元组", "访问元组内容", "元组的删除"],
  "函数的定义与调用": ["函数的定义", "函数的调用", "函数的返回值", "5.1函数的定义与调用"],
  "函数的参数传递": ["位置参数", "关键字参数", "默认参数", "可变参数*args", "可变参数**kwargs", "5.2函数的参数传递"],
  "变量的作用域": ["全局变量", "局部变量", "global语句"],
  "文件的打开和关闭": ["文件的打开", "文件的关闭", "with open语句"],
  "文件的读写": ["读取文件", "写入文件", "read()方法", "write()方法", "6.2文件的读写"],
  "文件与目录管理": ["文件管理", "目录管理", "6.3文件与目录管理"],
  "文件操作中的异常处理": ["预判异常", "捕获异常", "try-except"]
};

const PREFERRED_UNIT_TOC_TITLES = {
  unit01: ["理解程序设计", "体验Python编程", "单元盘点"],
  unit02: ["基础语法元素", "基本数据类型与函数", "单元拓展"],
  unit03: ["顺序结构", "选择结构", "循环结构", "单元拓展"],
  unit04: ["列表的应用", "字典的操作", "集合的运用", "元组的特性", "单元拓展"],
  unit05: ["函数的定义与调用", "函数的参数传递", "变量的作用域", "单元拓展"],
  unit06: ["文件的打开和关闭", "文件的读写", "文件与目录管理", "单元拓展"]
};

const CHAPTER_TOC_LEAF_ONLY_UNITS = ["unit02", "unit05", "unit06"];

let codeManualPromise = null;
let latestRenderToken = 0;
let expandedNodeIds = new Set();

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[ch]);
}

function normalizeTitle(value) {
  return String(value ?? "")
    .replace(/\s+/g, "")
    .replace(/[：:]/g, "")
    .replace(/[“”]/g, "\"")
    .replace(/[‘’]/g, "'")
    .replace(/（/g, "(")
    .replace(/）/g, ")")
    .replace(/【/g, "[")
    .replace(/】/g, "]")
    .replace(/\[\s*\]/g, "[]")
    .replace(/\(\s*\)/g, "()")
    .replace(/[·•]/g, "")
    .toLowerCase();
}

function buildTitleAliases(title) {
  const aliases = new Set();
  const raw = String(title ?? "").trim();
  const normalized = normalizeTitle(raw);
  if (normalized) {
    aliases.add(normalized);
  }
  aliases.add(normalizeTitle(raw.replace(/\s+/g, "")));
  aliases.add(normalizeTitle(raw.replace(/["“”]/g, "")));
  aliases.add(normalizeTitle(raw.replace(/\[\s/g, "[").replace(/\s\]/g, "]")));
  aliases.add(normalizeTitle(raw.replace(/\(\s/g, "(").replace(/\s\)/g, ")")));
  return Array.from(aliases).filter(Boolean);
}

function buildNodeCodeAliases(title) {
  const aliases = new Set(buildTitleAliases(title));
  const mappedTitles = MANUAL_CODE_SECTION_ALIASES[String(title ?? "").trim()] || [];
  for (const mappedTitle of mappedTitles) {
    for (const alias of buildTitleAliases(mappedTitle)) {
      aliases.add(alias);
    }
  }
  return Array.from(aliases).filter(Boolean);
}

export function findNodeById(nodes, id) {
  for (const node of nodes || []) {
    if (node.id === id) {
      return node;
    }
    const found = findNodeById(node.children || [], id);
    if (found) {
      return found;
    }
  }
  return null;
}

function hasContent(nodeId) {
  return Boolean(String(BOOK_CONTENT[nodeId]?.html ?? "").trim());
}

function firstReadableNodeId(nodes) {
  for (const node of nodes || []) {
    if (hasContent(node.id)) {
      return node.id;
    }
    const childId = firstReadableNodeId(node.children || []);
    if (childId) {
      return childId;
    }
  }
  return "";
}

function shouldHideInToc(node) {
  return HIDDEN_TOC_TITLE_PATTERNS.some((pattern) => pattern.test(String(node?.title ?? "")));
}

function isBroadNode(node) {
  const title = String(node?.title ?? "");
  return /^第\d+单元/.test(title) || /^(前言|教材内容|创作团队|教材特色)$/.test(title);
}

function findNodeByTitle(nodes, title) {
  const normalizedTitle = normalizeTitle(title);
  for (const node of nodes || []) {
    if (normalizeTitle(node.title) === normalizedTitle) {
      return node;
    }
    const found = findNodeByTitle(node.children || [], title);
    if (found) {
      return found;
    }
  }
  return null;
}

function unitIdFromContext(node, pathTitles) {
  const nodeUnit = String(node?.id || "").match(/^(unit\d+)/)?.[1];
  if (nodeUnit) {
    return nodeUnit;
  }
  const text = pathTitles.join(" ");
  const match = text.match(/第\s*(\d+)\s*单元/);
  if (!match) {
    return "";
  }
  return `unit${String(Number(match[1])).padStart(2, "0")}`;
}

const UNIT_WEEK_FALLBACK = {
  unit01: ["01"],
  unit02: ["02", "03", "04"],
  unit03: ["04", "05", "06", "07", "08"],
  unit04: ["08", "09", "10", "11", "12"],
  unit05: ["12", "13", "14", "15"],
  unit06: ["16", "17", "18"]
};

const RESOURCE_WEEK_RULES = [
  { unit: "unit01", titles: ["理解程序设计", "体验Python编程", "算法", "流程图", "程序设计语言"], weeks: ["01"] },
  { unit: "unit02", titles: ["基础语法元素", "常量", "变量", "标识符", "关键字", "赋值运算符"], weeks: ["02"] },
  { unit: "unit02", titles: ["基本数据类型与函数", "整型", "浮点型", "字符串", "布尔型", "输入函数", "输出函数", "常用内置函数"], weeks: ["03"] },
  { unit: "unit02", titles: ["单元拓展", "环保积分"], weeks: ["04"] },
  { unit: "unit03", titles: ["顺序结构"], weeks: ["04"] },
  { unit: "unit03", titles: ["选择结构", "单分支", "双分支", "多分支", "嵌套分支"], weeks: ["05"] },
  { unit: "unit03", titles: ["循环结构", "for循环", "while循环", "range", "累加器", "计数器"], weeks: ["06"] },
  { unit: "unit03", titles: ["循环控制", "break", "continue", "密码管理系统需求", "功能模块"], weeks: ["07"] },
  { unit: "unit03", titles: ["单元拓展", "密码管理系统"], weeks: ["07", "08"] },
  { unit: "unit04", titles: ["列表的应用", "列表", "索引"], weeks: ["08", "09"] },
  { unit: "unit04", titles: ["字典的操作", "字典", "键值对"], weeks: ["09", "10"] },
  { unit: "unit04", titles: ["集合的运用", "集合", "去重", "交集", "并集", "差集"], weeks: ["10"] },
  { unit: "unit04", titles: ["元组的特性", "元组"], weeks: ["11"] },
  { unit: "unit04", titles: ["单元拓展", "图书管理系统"], weeks: ["11", "12"] },
  { unit: "unit05", titles: ["函数的定义与调用", "函数的定义", "函数的调用", "函数的返回值"], weeks: ["12"] },
  { unit: "unit05", titles: ["函数的参数传递", "位置参数", "关键字参数", "默认参数", "可变参数"], weeks: ["13"] },
  { unit: "unit05", titles: ["变量的作用域", "局部变量", "全局变量", "global"], weeks: ["14"] },
  { unit: "unit05", titles: ["单元拓展", "工资管理系统"], weeks: ["15"] },
  { unit: "unit06", titles: ["文件的打开和关闭", "open", "close", "with open"], weeks: ["16"] },
  { unit: "unit06", titles: ["文件的读写", "读取文件", "写入文件", "read", "write", "readline", "readlines", "writelines"], weeks: ["16", "17"] },
  { unit: "unit06", titles: ["文件与目录管理", "目录", "重命名", "复制", "移动", "删除"], weeks: ["17"] },
  { unit: "unit06", titles: ["单元拓展", "通讯录管理系统", "异常处理"], weeks: ["18"] }
];

function teachingWeeksForNode(node, pathTitles) {
  const unit = unitIdFromContext(node, pathTitles);
  const normalizedContext = normalizeTitle(pathTitles.concat(node?.title || "").join(" "));
  const matched = RESOURCE_WEEK_RULES.find((rule) => {
    if (rule.unit !== unit) {
      return false;
    }
    return rule.titles.some((title) => normalizedContext.includes(normalizeTitle(title)));
  });
  return matched?.weeks || UNIT_WEEK_FALLBACK[unit] || [];
}

const STUDENT_RESOURCE_NAMES = new Set([
  "周练习说明",
  "周练习代码",
  "课堂任务单",
  "示例代码",
  "课堂检测题",
  "测试数据",
  "评价量规",
  "AI提示词",
  "课前导学H5",
  "课中互动H5",
  "课后巩固H5",
  "本周知识点H5入口",
  "学习智能体使用卡"
]);

const RESOURCE_TYPE_LABELS = {
  "教学资源": "学习资料",
  "检测": "自测",
  "评价": "自评",
  "测试": "测试",
  "代码": "代码",
  "练习": "练习",
  "AI": "AI",
  "H5": "H5",
  "PPT": "课件",
  "视频": "视频"
};

const STUDENT_RESOURCE_USES = {
  "周练习说明": "查看本周练习要求、提交方式和评价标准。",
  "周练习代码": "打开可运行、可改写的练习代码脚手架。",
  "课堂任务单": "跟随任务单完成课堂练习，记录思路、结果和疑问。",
  "示例代码": "参考示例代码，完成跟写、运行、调试和改写。",
  "课堂检测题": "完成本节小测，及时发现还需要巩固的知识点。",
  "测试数据": "用测试数据验证程序结果，练习边界情况检查。",
  "评价量规": "对照标准进行自评、互评，确认作品改进方向。",
  "AI提示词": "用提示词向 AI 追问思路、解释报错和生成测试样例。",
  "课前导学H5": "课前预习本节目标，记录已有经验和待解决问题。",
  "课中互动H5": "课堂中完成互动实验、即时反馈和代码挑战。",
  "课后巩固H5": "课后闯关复盘，检查自己是否真正掌握。",
  "本周知识点H5入口": "进入本周知识点互动页面，配合教材内容学习。",
  "学习智能体使用卡": "按步骤使用学习智能体完成提问、调试和反思。"
};

function studentResourceUse(resource) {
  const name = String(resource?.name || "");
  if (name.startsWith("电子课件PPT")) {
    return "打开与教材章节对应的电子课件，复习关键概念和示例。";
  }
  if (name.startsWith("教材展示小视频")) {
    return "观看项目演示，理解本单元任务的运行效果。";
  }
  return STUDENT_RESOURCE_USES[name] || resource?.use || "打开配套学习资源";
}

function isStudentResource(resource) {
  const name = String(resource?.name || "");
  return (
    STUDENT_RESOURCE_NAMES.has(name) ||
    name.startsWith("电子课件PPT") ||
    name.startsWith("教材展示小视频")
  );
}

function isPrimaryResource(resource) {
  const name = String(resource?.name || "");
  return (
    name === "周练习说明" ||
    name === "周练习代码" ||
    name === "本周知识点H5入口" ||
    name.endsWith("H5") ||
    name.startsWith("电子课件PPT") ||
    name.startsWith("教材展示小视频")
  );
}

function renderResourceLinks(resources, compact) {
  const visibleResources = (resources || [])
    .filter(isStudentResource)
    .filter((resource) => !compact || isPrimaryResource(resource));
  return visibleResources.map((resource) => `
    <a class="reader-resource-link" href="${escapeHtml(resource.path)}" target="_blank" rel="noopener">
      <span>${escapeHtml(RESOURCE_TYPE_LABELS[resource.type] || resource.type || "资源")}</span>
      <strong>${escapeHtml(resource.name)}</strong>
      <small>${escapeHtml(studentResourceUse(resource))}</small>
    </a>
  `).join("");
}

function buildTeachingResourcePanel(weekKeys) {
  const weeks = (weekKeys || []).map((key) => WEEK_RESOURCES[key]).filter(Boolean);
  if (!weeks.length) {
    return "";
  }
  const compact = weeks.length > 2;
  return `
    <section class="reader-resource-panel" aria-label="本节配套学习资源">
      <div class="reader-section-head">
        <span class="reader-section-kicker">学习资源</span>
        <h2 class="reader-section-title">周练习、课件、视频与互动 H5 入口</h2>
      </div>
      <div class="reader-week-resource-grid">
        ${weeks.map((week) => `
          <article class="reader-week-resource-card">
            <div class="reader-week-resource-head">
              <strong>第 ${String(week.week).padStart(2, "0")} 周</strong>
              <span>${escapeHtml(week.unit)}</span>
            </div>
            <h3>${escapeHtml(week.title)}</h3>
            <p>${escapeHtml(week.practice)}</p>
            <div class="reader-resource-links">
              ${renderResourceLinks(week.resources, compact)}
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function buildPreferredUnitChildren(nodes, preferredTitles, redirects) {
  const preferredChildren = [];
  const seenIds = new Set();
  const parentUnitId = String(nodes?.[0]?.id || "").match(/^(unit\d+)/)?.[1] || "";
  const shouldKeepChapterChildren = !CHAPTER_TOC_LEAF_ONLY_UNITS.includes(parentUnitId);

  for (const title of preferredTitles || []) {
    const matchedNode = findNodeByTitle(nodes, title);
    if (!matchedNode || seenIds.has(matchedNode.id)) {
      continue;
    }
    seenIds.add(matchedNode.id);
    if (!shouldKeepChapterChildren) {
      const fallbackId = hasContent(matchedNode.id)
        ? matchedNode.id
        : firstReadableNodeId(matchedNode.children || []);
      if (fallbackId) {
        redirects[matchedNode.id] = fallbackId;
      }
    }
    preferredChildren.push({
      ...matchedNode,
      children: shouldKeepChapterChildren
        ? buildReaderToc(matchedNode.children || [], matchedNode.id, redirects)
        : []
    });
  }

  return preferredChildren;
}

function buildReaderToc(nodes, parentVisibleId = "", redirects = {}) {
  const visibleNodes = [];

  for (const node of nodes || []) {
    if (shouldHideInToc(node)) {
      const visibleChildren = buildReaderToc(node.children || [], parentVisibleId, redirects);
      const fallbackId = firstReadableNodeId(visibleChildren) || parentVisibleId;
      if (fallbackId) {
        redirects[node.id] = fallbackId;
      }
      visibleNodes.push(...visibleChildren);
      continue;
    }

    const preferredTitles = PREFERRED_UNIT_TOC_TITLES[node.id];
    const visibleChildren = preferredTitles
      ? buildPreferredUnitChildren(node.children || [], preferredTitles, redirects)
      : buildReaderToc(node.children || [], node.id, redirects);
    visibleNodes.push({
      ...node,
      children: visibleChildren
    });
  }

  return visibleNodes;
}

const TOC_REDIRECTS = {};
const READER_TOC = buildReaderToc(BOOK_TOC, "", TOC_REDIRECTS);

async function loadCodeManual() {
  if (!codeManualPromise) {
    codeManualPromise = fetch(CODE_MANUAL_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load code manual: ${response.status}`);
        }
        return response.text();
      })
      .then(parseCodeManual)
      .catch(() => []);
  }
  return codeManualPromise;
}

function parseCodeManual(markdown) {
  const sections = [];
  const headingStack = [];
  const lines = String(markdown ?? "").split(/\r?\n/);
  let currentSection = null;
  let inCodeBlock = false;
  let codeLines = [];
  let codeLanguage = "python";
  let pendingLabel = "";

  for (const rawLine of lines) {
    const line = rawLine ?? "";
    const headingMatch = !inCodeBlock ? line.match(/^(#{2,4})\s+(.+)$/) : null;

    if (headingMatch) {
      const level = headingMatch[1].length;
      const title = headingMatch[2].trim();
      while (headingStack.length && headingStack[headingStack.length - 1].level >= level) {
        headingStack.pop();
      }
      const parentPath = headingStack.map((item) => item.title);
      currentSection = {
        level,
        title,
        titleAliases: buildTitleAliases(title),
        path: parentPath.concat(title),
        body: [],
        codeBlocks: []
      };
      sections.push(currentSection);
      headingStack.push({ level, title });
      pendingLabel = "";
      continue;
    }

    if (line.startsWith("```")) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLanguage = line.slice(3).trim() || "python";
        const lastText = currentSection?.body?.findLast?.((item) => item.trim()) || "";
        pendingLabel = lastText.trim();
        codeLines = [];
      } else if (currentSection) {
        currentSection.codeBlocks.push({
          language: codeLanguage,
          label: pendingLabel,
          code: codeLines.join("\n").trim()
        });
        inCodeBlock = false;
        codeLines = [];
        pendingLabel = "";
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (currentSection && line.trim()) {
      currentSection.body.push(line.trim());
    }
  }

  return sections;
}

function normalizeRequestedNodeId(nodeId) {
  const normalizedId = String(nodeId || "");
  return TOC_REDIRECTS[normalizedId] || normalizedId;
}

function resolveReadableNodeId(nodeId, toc = READER_TOC) {
  const normalizedId = normalizeRequestedNodeId(nodeId);
  const node = findNodeById(toc, normalizedId);
  if (!node) {
    return firstReadableNodeId(toc);
  }
  if (hasContent(node.id)) {
    return node.id;
  }
  return firstReadableNodeId(node.children || []) || firstReadableNodeId(toc);
}

export function resolveInitialNodeId(hashValue, toc = READER_TOC) {
  const normalized = String(hashValue || "").replace(/^#/, "");
  const decoded = normalized ? decodeURIComponent(normalized) : "";
  if (decoded) {
    return resolveReadableNodeId(decoded, toc);
  }
  return firstReadableNodeId(toc);
}

function buildPath(nodes, id, trail = []) {
  for (const node of nodes || []) {
    const nextTrail = trail.concat(node);
    if (node.id === id) {
      return nextTrail;
    }
    const childTrail = buildPath(node.children || [], id, nextTrail);
    if (childTrail.length) {
      return childTrail;
    }
  }
  return [];
}

function toggleNodeExpansion(nodeId) {
  if (!nodeId) {
    return;
  }
  if (expandedNodeIds.has(nodeId)) {
    expandedNodeIds.delete(nodeId);
  } else {
    expandedNodeIds.add(nodeId);
  }
  saveExpandedState();
}

function syncExpandedState(activePathIds) {
  for (const id of activePathIds || []) {
    expandedNodeIds.add(id);
  }
}

function loadExpandedState() {
  try {
    const raw = window.localStorage.getItem(TOC_EXPANDED_STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    if (Array.isArray(parsed)) {
      expandedNodeIds = new Set(parsed.filter(Boolean));
    }
  } catch {
    expandedNodeIds = new Set();
  }
}

function saveExpandedState() {
  try {
    window.localStorage.setItem(TOC_EXPANDED_STORAGE_KEY, JSON.stringify(Array.from(expandedNodeIds)));
  } catch {
    // Ignore persistence failures and keep in-memory state.
  }
}

function renderTocNodes(nodes, activeId, activePathIds, depth = 0) {
  return (nodes || []).map((node) => {
    const hasChildren = (node.children || []).length > 0;
    const isExpanded = expandedNodeIds.has(node.id);
    return `
    <li class="toc-item${depth === 0 ? " is-book-section" : ""}${hasChildren ? " has-children" : ""}${isExpanded ? " is-expanded" : ""}">
      <div class="toc-row">
        ${hasChildren ? `
          <button class="reader-toc-toggle" type="button" data-toggle-node-id="${escapeHtml(node.id)}" aria-expanded="${isExpanded ? "true" : "false"}" aria-label="${isExpanded ? "折叠目录" : "展开目录"}">
            <span class="reader-toc-toggle-icon"></span>
          </button>
        ` : `<span class="reader-toc-toggle reader-toc-toggle--spacer" aria-hidden="true"></span>`}
        <button class="toc-link${activePathIds.has(node.id) ? " is-current-path" : ""}${node.id === activeId ? " is-active" : ""}" type="button" data-node-id="${escapeHtml(node.id)}" data-depth="${depth}">
          <span>${escapeHtml(node.title)}</span>
        </button>
      </div>
      ${hasChildren && isExpanded ? `<ul class="toc-children">${renderTocNodes(node.children, activeId, activePathIds, depth + 1)}</ul>` : ""}
    </li>
  `;
  }).join("");
}

function renderReaderShell() {
  const app = document.getElementById("reader-app");
  if (!app) {
    return;
  }

  app.innerHTML = `
    <div class="reader-shell">
      <aside class="reader-sidebar">
        <div class="reader-brand">
          <span class="reader-brand-tag">数字教材</span>
          <div class="reader-brand-title-row">
            <strong>${escapeHtml(BOOK_META.title)}</strong>
            <a class="reader-ai-fab" href="https://edupyai.cn" target="_blank" rel="noreferrer noopener" aria-label="打开 EduPy AI 学习网站">
              <span class="reader-ai-icon" aria-hidden="true">AI</span>
              <span class="reader-ai-label">学习网站</span>
            </a>
          </div>
          <small>${escapeHtml(BOOK_META.subtitle)}</small>
        </div>
        <nav class="reader-toc" aria-label="教材目录">
          <ul id="reader-toc-list" class="toc-root"></ul>
        </nav>
      </aside>
      <main class="reader-main">
        <header class="reader-header">
          <div id="reader-breadcrumbs" class="reader-breadcrumbs"></div>
          <h1 id="reader-title" class="reader-title"></h1>
          <p class="reader-subtitle">目录对应教材结构，正文按章节连续阅读，并补回教材示例代码。</p>
        </header>
        <article id="reader-content" class="reader-content"></article>
      </main>
    </div>
  `;
}

function buildCodeCardHtml(block, index, options = {}) {
  const inline = options.inline === true;
  return `
    <section class="reader-example-card${inline ? " is-inline" : ""}">
      <div class="reader-example-meta">
        <div class="reader-example-head">
          <span class="reader-example-index">示例 ${index + 1}</span>
          <button class="reader-copy-button" type="button">复制代码</button>
        </div>
        <h3>${escapeHtml(formatCodeBlockTitle(block, index))}</h3>
      </div>
      <pre class="reader-code"><code>${escapeHtml(block.code)}</code></pre>
    </section>
  `;
}

function buildCodeSectionHtml(blocks) {
  if (!blocks.length) {
    return "";
  }

  return `
    <section class="reader-code-section">
      <div class="reader-section-head">
        <span class="reader-section-kicker">教材代码</span>
        <h2 class="reader-section-title">本节示例代码</h2>
      </div>
      <div class="reader-example-list">
        ${blocks.map((block, index) => buildCodeCardHtml(block, index)).join("")}
      </div>
    </section>
  `;
}

function formatCodeBlockTitle(block, index) {
  const fallbackTitle = String(block?.title || "").trim() || `示例代码 ${index + 1}`;
  const rawLabel = String(block?.label || "").trim();

  if (!rawLabel) {
    return fallbackTitle;
  }

  if (/^(算法描述|编写程序|调试运行|示例|实战|分析问题|设计算法)$/i.test(rawLabel)) {
    return fallbackTitle;
  }

  if (rawLabel.length <= 3) {
    return fallbackTitle;
  }

  if (normalizeTitle(rawLabel) === normalizeTitle(fallbackTitle)) {
    return fallbackTitle;
  }

  return rawLabel;
}

function collectRelevantCodeBlocks(sections, node, pathTitles) {
  if (!sections.length || !node || isBroadNode(node)) {
    return [];
  }

  const currentUnitTitle = pathTitles.find((title) => /^第\d+单元/.test(title)) || "";
  const nodeAliases = buildNodeCodeAliases(node.title);
  const seenCodes = new Set();
  const results = [];

  for (const section of sections) {
    const isSameUnit = !currentUnitTitle || section.path.some((item) => normalizeTitle(item) === normalizeTitle(currentUnitTitle));
    const isRelevantPath = section.path.some((item) => {
      const sectionAliases = buildTitleAliases(item);
      return nodeAliases.some((alias) => sectionAliases.includes(alias));
    });

    if (!isSameUnit || !isRelevantPath || !section.codeBlocks.length) {
      continue;
    }

    for (const block of section.codeBlocks) {
      if (!block.code || seenCodes.has(block.code)) {
        continue;
      }
      seenCodes.add(block.code);
      results.push({
        title: section.title,
        label: block.label || section.title,
        language: block.language,
        code: block.code
      });
    }
  }

  return results;
}

function findInlineCodeAnchor(contentEl, block, usedAnchors) {
  const elements = Array.from(contentEl.querySelectorAll("p, h3, h4, h5, h6"));
  const labelAliases = buildTitleAliases(block.label).filter((alias) => alias.length > 2);
  const titleAliases = buildTitleAliases(block.title).filter((alias) => alias.length > 2);
  const keywordAnchors = elements.filter((el) => /示例|编写程序|实战|调试运行/.test(el.textContent || ""));
  const exampleTokenMatch = String(block.label || "").match(/示例\s*(\d+)/);

  if (exampleTokenMatch) {
    const exampleToken = `示例${exampleTokenMatch[1]}`;
    const matched = keywordAnchors.find((el) => {
      if (usedAnchors.has(el)) {
        return false;
      }
      return normalizeTitle(el.textContent).includes(normalizeTitle(exampleToken));
    });
    if (matched) {
      return matched;
    }
  }

  for (const alias of labelAliases) {
    const matched = elements.find((el) => {
      if (usedAnchors.has(el)) {
        return false;
      }
      const text = normalizeTitle(el.textContent);
      return text.includes(alias) || alias.includes(text);
    });
    if (matched) {
      return matched;
    }
  }

  for (const alias of titleAliases) {
    const matched = keywordAnchors.find((el) => {
      if (usedAnchors.has(el)) {
        return false;
      }
      const text = normalizeTitle(el.textContent);
      return text.includes(alias) || alias.includes(text);
    });
    if (matched) {
      return matched;
    }
  }

  return keywordAnchors.find((el) => !usedAnchors.has(el)) || null;
}

function insertInlineCodeBlocks(contentEl, codeBlocks) {
  const usedAnchors = new Set();
  const leftovers = [];

  codeBlocks.forEach((block, index) => {
    const anchor = findInlineCodeAnchor(contentEl, block, usedAnchors);
    if (!anchor) {
      leftovers.push(block);
      return;
    }
    usedAnchors.add(anchor);
    anchor.insertAdjacentHTML("afterend", buildCodeCardHtml(block, index, { inline: true }));
  });

  if (leftovers.length) {
    contentEl.insertAdjacentHTML("beforeend", buildCodeSectionHtml(leftovers));
  }
}

async function renderCodeAppendix(contentEl, node, pathTitles, renderToken) {
  const sections = await loadCodeManual();
  if (renderToken !== latestRenderToken || !contentEl?.isConnected) {
    return;
  }

  const codeBlocks = collectRelevantCodeBlocks(sections, node, pathTitles);
  if (!codeBlocks.length) {
    return;
  }

  insertInlineCodeBlocks(contentEl, codeBlocks);
}

function fallbackCopyText(codeText) {
  const textarea = document.createElement("textarea");
  textarea.value = codeText;
  textarea.setAttribute("readonly", "readonly");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function copyCodeFromCard(button) {
  const card = button?.closest(".reader-example-card");
  const codeEl = card?.querySelector(".reader-code code");
  const codeText = codeEl?.textContent?.trim();
  if (!button || !codeText) {
    return;
  }

  try {
    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(codeText);
      } catch {
        fallbackCopyText(codeText);
      }
    } else {
      fallbackCopyText(codeText);
    }

    const originalText = button.dataset.originalText || button.textContent || "复制代码";
    button.dataset.originalText = originalText;
    button.classList.add("is-copied");
    card?.classList.add("is-copied");
    button.textContent = "代码已复制";
    window.setTimeout(() => {
      if (button.isConnected) {
        button.classList.remove("is-copied");
        card?.classList.remove("is-copied");
        button.textContent = originalText;
      }
    }, 1600);
  } catch {
    button.textContent = "复制失败";
    window.setTimeout(() => {
      if (button.isConnected) {
        button.textContent = button.dataset.originalText || "复制代码";
      }
    }, 1600);
  }
}

async function renderNode(nodeId, options = {}) {
  const activeId = resolveReadableNodeId(nodeId, READER_TOC);
  const tocList = document.getElementById("reader-toc-list");
  const titleEl = document.getElementById("reader-title");
  const breadcrumbsEl = document.getElementById("reader-breadcrumbs");
  const contentEl = document.getElementById("reader-content");
  const node = findNodeById(READER_TOC, activeId);
  const fallbackId = firstReadableNodeId(READER_TOC);
  const content = BOOK_CONTENT[activeId] || BOOK_CONTENT[fallbackId];

  if (!tocList || !titleEl || !breadcrumbsEl || !contentEl || !content) {
    return;
  }

  const renderToken = ++latestRenderToken;
  const activePath = buildPath(READER_TOC, activeId);
  const pathTitles = activePath.map((item) => item.title);
  const activePathIds = new Set(activePath.map((item) => item.id));
  if (options.expandActivePath !== false) {
    syncExpandedState(activePathIds);
  }

  tocList.innerHTML = renderTocNodes(READER_TOC, activeId, activePathIds);
  titleEl.textContent = content.title || node?.title || BOOK_META.title;
  breadcrumbsEl.textContent = pathTitles.join(" / ");
  contentEl.innerHTML = content.html || "<p>当前节点暂无内容。</p>";
  await renderCodeAppendix(contentEl, node, pathTitles, renderToken);
  if (renderToken === latestRenderToken && contentEl.isConnected) {
    contentEl.insertAdjacentHTML("beforeend", buildTeachingResourcePanel(teachingWeeksForNode(node, pathTitles)));
  }

  const activeButton = tocList.querySelector(".toc-link.is-active");
  if (activeButton) {
    activeButton.scrollIntoView({ block: "nearest" });
  }
}

function bindNavigation() {
  document.addEventListener("click", (event) => {
    const copyButton = event.target.closest(".reader-copy-button");
    if (copyButton) {
      event.preventDefault();
      copyCodeFromCard(copyButton);
      return;
    }

    const toggleButton = event.target.closest("[data-toggle-node-id]");
    if (toggleButton) {
      event.preventDefault();
      toggleNodeExpansion(toggleButton.getAttribute("data-toggle-node-id"));
      renderNode(resolveInitialNodeId(window.location.hash, READER_TOC), { expandActivePath: false });
      return;
    }

    const target = event.target.closest("[data-node-id]");
    if (!target) {
      return;
    }

    const nodeId = resolveReadableNodeId(target.getAttribute("data-node-id"), READER_TOC);
    if (nodeId) {
      window.location.hash = encodeURIComponent(nodeId);
    }
  });

  window.addEventListener("hashchange", () => {
    renderNode(resolveInitialNodeId(window.location.hash, READER_TOC));
  });
}

function init() {
  if (typeof document === "undefined") {
    return;
  }

  if (!firstReadableNodeId(READER_TOC)) {
    return;
  }

  loadExpandedState();
  renderReaderShell();
  bindNavigation();
  renderNode(resolveInitialNodeId(window.location.hash, READER_TOC));
}

init();
