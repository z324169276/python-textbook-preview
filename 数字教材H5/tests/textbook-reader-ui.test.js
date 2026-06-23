import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

const rootDir = path.resolve("d:\\一商校\\学年教学文件\\2026-2027学年第一学期\\Python\\数字教材H5");
const shellSource = readFileSync(path.join(rootDir, "assets", "textbook-shell.js"), "utf8");
const cssSource = readFileSync(path.join(rootDir, "assets", "textbook-shell.css"), "utf8");
const lessonDataSource = readFileSync(path.join(rootDir, "assets", "lesson-data.js"), "utf8");

test("code examples should render copy buttons and wire clipboard copy behavior", () => {
  assert.match(shellSource, /reader-copy-button/, "缺少代码复制按钮结构");
  assert.match(shellSource, /navigator\.clipboard\.writeText/, "缺少复制到剪贴板逻辑");
  assert.match(shellSource, /代码已复制|复制代码/, "缺少复制反馈文案");
});

test("copy button should have dedicated styles", () => {
  assert.match(cssSource, /\.reader-copy-button\b/, "缺少复制按钮样式");
});

test("toc should support collapse state and current-path default expansion", () => {
  assert.match(shellSource, /reader-toc-toggle/, "缺少目录折叠按钮结构");
  assert.match(shellSource, /expandedNodeIds|expandedState|toggleNodeExpansion/, "缺少目录展开状态逻辑");
  assert.match(shellSource, /activePathIds/, "缺少当前路径展开依据");
});

test("code blocks should be inserted near knowledge-point anchors instead of only appending to the end", () => {
  assert.match(shellSource, /insertInlineCodeBlocks|injectInlineCodeBlocks|placeCodeBlocksInline/, "缺少正文内嵌代码逻辑");
  assert.match(shellSource, /示例|编写程序|实战|调试运行/, "缺少基于教材锚点的插入依据");
});

test("toc expansion state should persist across reloads", () => {
  assert.match(shellSource, /localStorage/, "缺少目录展开状态持久化");
  assert.match(shellSource, /readerTocExpanded|tocExpanded/, "缺少目录展开状态存储键");
});

test("copy success should trigger a visual highlight state", () => {
  assert.match(shellSource, /classList\.add\(["']is-copied["']\)/, "缺少复制成功高亮状态");
  assert.match(cssSource, /\.reader-example-card\.is-copied|\.reader-copy-button\.is-copied/, "缺少复制成功高亮样式");
});

test("code alias matching should support refined textbook terminology", () => {
  assert.match(shellSource, /"字符串（str）": \["常用转义字符", "格式化字符串", "f-string"/, "缺少 f-string 级别名映射");
  assert.match(shellSource, /"文件的读写": \["读取文件", "写入文件", "read\(\)方法", "write\(\)方法"/, "缺少文件读写方法级别名映射");
  assert.match(shellSource, /"输入\/输出函数": \["输入函数 input\(\)", "输出函数 print\(\)", "format\(\)方法"/, "缺少输入输出函数的 format 级别名映射");
  assert.match(shellSource, /"文件的打开和关闭": \["文件的打开", "文件的关闭", "with open语句"/, "缺少 with open 级别名映射");
  assert.match(shellSource, /"文件操作中的异常处理": \["预判异常", "捕获异常", "try-except"/, "缺少 try-except 级别名映射");
});

test("current path nodes should have enhanced visual emphasis", () => {
  assert.match(cssSource, /\.toc-link\.is-current-path::before/, "缺少当前路径高亮侧边条");
  assert.match(cssSource, /\.toc-link\.is-current-path[\s\S]*background:/, "缺少当前路径背景强化");
  assert.match(shellSource, /is-book-section/, "缺少一级目录分组类名");
  assert.match(cssSource, /\.toc-item\.is-book-section/, "缺少一级目录分组样式");
});

test("ai floating entry should include richer hover motion styling", () => {
  assert.match(cssSource, /\.reader-ai-fab::before/, "缺少AI入口光晕层");
  assert.match(cssSource, /@keyframes ai-fab-pulse/, "缺少AI入口脉冲动画");
});

test("preface toc should continue hiding structural noise nodes", () => {
  assert.match(shellSource, /\/\^模块\[:：\]环节\[:：\]功能定位与设计理念\$\//, "缺少前言结构噪音过滤规则");
});

test("latest word chapter filenames should be reflected in alias matching", () => {
  assert.match(shellSource, /"基础语法元素":[\s\S]*"2\.1基础语法元素"/, "缺少 2.1 分章别名");
  assert.match(shellSource, /"基本数据类型与函数":[\s\S]*"2\.2基本数据类型与函数"/, "缺少 2.2 分章别名");
  assert.match(shellSource, /"函数的定义与调用":[\s\S]*"5\.1函数的定义与调用"/, "缺少 5.1 分章别名");
  assert.match(shellSource, /"函数的参数传递":[\s\S]*"5\.2函数的参数传递"/, "缺少 5.2 分章别名");
  assert.match(shellSource, /"文件的读写":[\s\S]*"6\.2文件的读写"/, "缺少 6.2 分章别名");
  assert.match(shellSource, /"文件与目录管理":[\s\S]*"6\.3文件与目录管理"/, "缺少 6.3 分章别名");
  assert.match(shellSource, /"理解程序设计":[\s\S]*"1\.1理解程序设计"/, "缺少 1.1 分章别名");
});

test("toc should prefer final textbook chapter titles for each unit", () => {
  assert.match(shellSource, /const PREFERRED_UNIT_TOC_TITLES = \{/, "缺少按定稿教材章节重组目录的映射表");
  assert.match(shellSource, /unit01: \["理解程序设计", "体验Python编程", "单元盘点"\]/, "缺少第1单元的定稿章节目录");
  assert.match(shellSource, /unit02: \["基础语法元素", "基本数据类型与函数", "单元拓展"\]/, "缺少第2单元的定稿章节目录");
  assert.match(shellSource, /unit06: \["文件的打开和关闭", "文件的读写", "文件与目录管理", "单元拓展"\]/, "缺少第6单元的定稿章节目录");
  assert.match(shellSource, /findPreferredChapterNodes|buildPreferredUnitChildren/, "缺少按章节标题重组目录的逻辑");
});

test("chapter-level toc should avoid exposing overly fine-grained knowledge nodes for units 2, 5, and 6", () => {
  assert.match(shellSource, /const CHAPTER_TOC_LEAF_ONLY_UNITS = \[/, "缺少章节级目录收口单元配置");
  assert.match(shellSource, /unit02/, "缺少第2单元章节级收口配置");
  assert.match(shellSource, /unit05/, "缺少第5单元章节级收口配置");
  assert.match(shellSource, /unit06/, "缺少第6单元章节级收口配置");
  assert.match(shellSource, /buildPreferredUnitChildren[\s\S]*children: shouldKeepChapterChildren/, "缺少章节级目录是否继续展开的判断");
});

test("chapter-level toc leaves should still keep readable-node redirects", () => {
  assert.match(shellSource, /const fallbackId = hasContent\(matchedNode\.id\)\s*\?\s*matchedNode\.id\s*:\s*firstReadableNodeId\(matchedNode\.children \|\| \[\]\);/, "缺少优先保留章节正文的回退目标");
  assert.match(shellSource, /if \(fallbackId\) \{\s*redirects\[matchedNode\.id\] = fallbackId;\s*\}/, "缺少受保护的章节叶子节点回退映射写入");
});

test("unit02 typography should expose format-string content as explicit textbook heading", () => {
  assert.match(lessonDataSource, /<h5 class='reader-heading level-5'>格式化字符串<\/h5>/, "第2单元缺少“格式化字符串”的明确层级标题");
  assert.match(lessonDataSource, /<h6 class='reader-label'>② format\(\)方法<\/h6>/, "第2单元缺少 format()方法的小节标签");
});

test("unit06 file-writing copy should avoid duplicated wording", () => {
  assert.doesNotMatch(lessonDataSource, /write\(\)方法用于用于向文件写入单个字符串/, "第6单元仍存在“用于用于”的病句");
  assert.match(lessonDataSource, /write\(\)方法用于向文件写入单个字符串/, "第6单元缺少修正后的 write()方法描述");
});

test("unit05 transition pages should not outrank chapter headings", () => {
  assert.match(lessonDataSource, /"unit05-思维延展-13"[\s\S]*<h3 class='reader-heading level-3'>思维延展<\/h3>/, "第5单元思维延展页标题层级仍偏高");
  assert.match(lessonDataSource, /"unit05-ai导学-14"[\s\S]*<h3 class='reader-heading level-3'>AI导学<\/h3>/, "第5单元AI导学页标题层级仍偏高");
  assert.match(lessonDataSource, /"unit05-3-编写程序-15"[\s\S]*<h3 class='reader-heading level-3'>3\. 编写程序<\/h3>/, "第5单元编写程序页标题层级仍偏高");
});

test("unit06 transition pages should align with chapter-level headings", () => {
  assert.match(lessonDataSource, /"unit06-思维延展-12"[\s\S]*<h3 class='reader-heading level-3'>思维延展<\/h3>/, "第6单元思维延展页标题层级仍偏高");
  assert.match(lessonDataSource, /"unit06-ai导学-13"[\s\S]*<h3 class='reader-heading level-3'>AI导学<\/h3>/, "第6单元AI导学页标题层级仍偏高");
});

test("unit05 practice steps should render as explicit textbook labels", () => {
  assert.match(
    lessonDataSource,
    /"unit05-3-编写程序-07"[\s\S]*<h6 class='reader-label'>分析问题<\/h6>[\s\S]*<h6 class='reader-label'>设计算法<\/h6>[\s\S]*<h6 class='reader-label'>编写程序<\/h6>[\s\S]*<h6 class='reader-label'>调试运行<\/h6>/,
    "第5单元首个编写程序页的步骤标签仍未教材化"
  );
  assert.match(
    lessonDataSource,
    /"unit05-3-编写程序-15"[\s\S]*<h6 class='reader-label'>分析问题<\/h6>[\s\S]*<h6 class='reader-label'>设计算法<\/h6>[\s\S]*<h6 class='reader-label'>编写程序：<\/h6>[\s\S]*<h6 class='reader-label'>调试运行<\/h6>/,
    "第5单元参数传递页的步骤标签仍未教材化"
  );
});

test("unit06 file-operation practice steps should render as explicit textbook labels", () => {
  assert.match(
    lessonDataSource,
    /"unit06-with-open语句-11"[\s\S]*<h6 class='reader-label'>分析问题<\/h6>[\s\S]*<h6 class='reader-label'>设计算法<\/h6>[\s\S]*<h6 class='reader-label'>编写程序<\/h6>[\s\S]*<h6 class='reader-label'>调试运行<\/h6>/,
    "第6单元 with open 实战页的步骤标签仍未教材化"
  );
  assert.match(
    lessonDataSource,
    /"unit06-writelines-方法-22"[\s\S]*<h6 class='reader-label'>分析问题<\/h6>[\s\S]*<h6 class='reader-label'>设计算法<\/h6>[\s\S]*<h6 class='reader-label'>编写程序<\/h6>[\s\S]*<h6 class='reader-label'>调试运行<\/h6>/,
    "第6单元 writelines 实战页的步骤标签仍未教材化"
  );
});

test("unit06 tail pages should keep textbook-level heading hierarchy", () => {
  assert.match(
    lessonDataSource,
    /"unit06-思维延展-38"[\s\S]*"title": "思维延展"[\s\S]*<h3 class='reader-heading level-3'>思维延展<\/h3>/,
    "第6单元尾部思维延展页仍保留异常冒号或过高标题"
  );
  assert.match(
    lessonDataSource,
    /"unit06-单元盘点-56"[\s\S]*<h3 class='reader-heading level-3'>单元盘点<\/h3>/,
    "第6单元单元盘点页标题层级仍偏高"
  );
});

test("unit06 extension modules should use textbook labels instead of over-strong headings", () => {
  assert.match(
    lessonDataSource,
    /"unit06-系统解析-45"[\s\S]*<h6 class='reader-label'>模块1 初始化数据<\/h6>[\s\S]*<h6 class='reader-label'>算法描述：<\/h6>[\s\S]*<h6 class='reader-label'>程序代码：<\/h6>[\s\S]*<h6 class='reader-label'>模块2 显示菜单<\/h6>/,
    "第6单元系统解析中的模块与说明标签仍未教材化"
  );
  assert.match(
    lessonDataSource,
    /"unit06-模块1-初始化数据-46"[\s\S]*<h6 class='reader-label'>模块1 初始化数据<\/h6>[\s\S]*<h6 class='reader-label'>算法描述：<\/h6>[\s\S]*<h6 class='reader-label'>程序代码：<\/h6>/,
    "第6单元模块1详情页仍未使用教材标签"
  );
});
