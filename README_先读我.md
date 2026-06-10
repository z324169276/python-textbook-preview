# GitHub Pages 专家预览版部署说明

## 一、用途

本目录用于把 Python 数字教材临时发布到 GitHub Pages，方便专家在线预览。

## 二、目录说明

- `docs/`：GitHub Pages 发布目录。
- `docs/index.html`：预览入口，会自动跳转到 `数字教材H5/index.html`。
- `docs/.nojekyll`：关闭 Jekyll 处理，确保中文路径和静态资源按原样发布。
- `docs/大文件资源说明.html`：视频和 PDF 未纳入预览包时的说明页。

## 三、未纳入的大文件

由于 GitHub 对普通仓库大文件有限制，本预览包未包含：

- `Python学习智能体功能演示.mp4`
- `Python程序设计基础——AI辅助学习.pdf`

正式部署时建议将这两个文件放到火山引擎 TOS/CDN 或 Supabase Storage。

## 四、GitHub Pages 设置

1. 新建 GitHub 仓库，例如 `python-textbook-preview`。
2. 上传本目录下的全部内容，保持 `docs/` 在仓库根目录。
3. 进入仓库 `Settings` -> `Pages`。
4. `Build and deployment` 选择 `Deploy from a branch`。
5. Branch 选择 `main`，Folder 选择 `/docs`。
6. 保存后等待 GitHub Pages 发布。

发布地址通常为：

```text
https://你的GitHub用户名.github.io/python-textbook-preview/
```

## 五、可选：绑定自定义域名

本预览包已在 `docs/CNAME` 中写入：

```text
bookpyai.cn
```

在火山引擎域名解析中，将 `bookpyai.cn` 指向 GitHub Pages。根域名通常建议添加 GitHub Pages 的 A 记录；如果改用 `www.bookpyai.cn`，则添加 CNAME 指向 GitHub Pages 分配的域名。发布完成后，回到 GitHub Pages 设置中确认 Custom domain 为 `bookpyai.cn`，并启用 Enforce HTTPS。
