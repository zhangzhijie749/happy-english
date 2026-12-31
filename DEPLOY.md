# 📱 快乐英语 APP 部署指南

> 把网页变成手机 APP，免费、不需要服务器、不需要写代码。

---

## 方案 A：Vercel 部署（最简单，强烈推荐 ⭐）

Vercel 是一个免费的静态网站托管平台，支持拖拽上传，1 分钟就能上线。

### 第 1 步：注册账号

1. 打开 [https://vercel.com](https://vercel.com)
2. 点击 **"Sign Up"**
3. 选择 **"Continue with GitHub"**（用 GitHub 账号登录，如果没有 GitHub 会顺便帮你创建一个）

### 第 2 步：新建项目

1. 登录后进入 Vercel 后台
2. 点击 **"Add New..." → "Project"**
3. 在导入页面，选择 **"Import Git Repository"** 或者直接用 **"Upload"**

> 💡 **如果你没有 GitHub 仓库**，看下面的"直接上传文件夹"方式。

### 第 3 步：直接上传文件夹（最快）

1. 在你的电脑上，**把下面这 6 个文件打包成一个 zip**：
   - `index.html`
   - `style.css`
   - `app.js`
   - `words.js`
   - `manifest.json`
   - `sw.js`

2. 回到 Vercel，选择 **"Upload"** 或 **"Import Git Repository"**
3. 如果选 Upload：直接拖拽 zip 文件上传
4. 如果选 GitHub：先把代码传到 GitHub（看方案 B）

### 第 4 步：部署

1. 项目名填 `happy-english`（随便取）
2. Framework Preset 选 **"Other"**
3. 点击 **"Deploy"**
4. 等 30 秒，会显示 **"Congratulations!"**
5. 点击链接，比如：`https://happy-english-xxx.vercel.app`

✅ **部署完成！这个链接就是你的 APP 地址。**

---

## 方案 B：GitHub Pages 部署（经典方案）

### 第 1 步：注册 GitHub

1. 打开 [https://github.com](https://github.com)
2. 点击 **"Sign up"**
3. 输入邮箱、密码、用户名，按提示完成注册
4. 去邮箱验证

### 第 2 步：创建仓库

1. 登录 GitHub
2. 点击右上角 **"+" → "New repository"**
3. Repository name 填 `yingyu`（可以改）
4. 选择 **"Public"**（免费）
5. 点击 **"Create repository"**

### 第 3 步：上传代码

#### 方法一：网页直接上传（不用装任何软件）

1. 进入你刚创建的仓库页面
2. 点击 **"uploading an existing file"**
3. 把你的 6 个文件（index.html, style.css, app.js, words.js, manifest.json, sw.js）**全部拖进去**
4. 页面往下拉，点击 **"Commit changes"**

#### 方法二：用 Git（适合有基础的用户）

```bash
cd 你的项目文件夹
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/你的用户名/yingyu.git
git push -u origin main
```

### 第 4 步：开启 GitHub Pages

1. 在仓库页面，点击顶部的 **"Settings"**
2. 左侧菜单点击 **"Pages"**
3. **Source** 选择 **"Deploy from a branch"**
4. **Branch** 选择 **"main"**，文件夹选 **"/(root)"**
5. 点击 **"Save"**
6. 等 1-2 分钟，刷新页面
7. 会显示一个绿色链接：`https://你的用户名.github.io/yingyu/`

✅ **这就是你的 APP 网址！**

---

## 📲 手机安装步骤

### 安卓手机（Android）

1. **打开手机浏览器**（Chrome 或系统自带浏览器）
2. 输入你部署后的地址，比如：
   - Vercel: `https://happy-english-xxx.vercel.app`
   - GitHub: `https://你的用户名.github.io/yingyu/`
3. 等页面加载完（看到"快乐英语"启动页）
4. 点击浏览器菜单（右上角三个点）
5. 选择 **"添加到主屏幕"** 或 **"安装应用"**
6. 按照提示点击 **"安装"**
7. ✅ 桌面上出现 "快乐英语" 图标，打开即可使用

### 苹果手机（iPhone）

1. **打开 Safari 浏览器**（必须用 Safari）
2. 输入你的 APP 地址
3. 等页面加载完
4. 点击底部中间的 **"分享" 按钮**（方框带箭头的图标）
5. 往上滑，选择 **"添加到主屏幕"**
6. 点击右上角 **"添加"**
7. ✅ 主屏幕上出现 "快乐英语" 图标，像原生 APP 一样使用

> 📌 **iPhone 提示**：iOS 的语音朗读（🔊按钮）需要在设置中开启：
> 设置 → 辅助功能 → 朗读内容 → 开启"朗读所选项"

---

## 🔧 常见问题

**Q：安装后没网能用吗？**
> 可以！第一次打开需要有网，之后 Service Worker 会把资源缓存到本地，没网也能学单词。

**Q：换手机了怎么办？**
> 重新打开你的网址，再安装一次即可。学习记录保存在原来手机的浏览器本地，换手机不会带过去。

**Q：我想更新单词，怎么同步到手机上？**
> 你只需要更新代码重新部署，用户打开手机上的 APP 时会自动更新。

**Q：Vercel 和 GitHub Pages 哪个好？**
> - **Vercel**：国内访问可能稍慢，但部署最简单，界面最友好
> - **GitHub Pages**：稳定、免费、国内速度一般，和代码仓库在一起方便管理
> - 两个都免费，选一个就行

**Q：需要买域名吗？**
> **不需要**。Vercel 和 GitHub Pages 都免费提供 `https://` 开头的网址。如果你想用自己买的域名（如 `yingyu.com`），后面可以绑定，但不是必须的。

---

## 🚀 下一步（可选）

如果你想让 APP 更完善，可以考虑：

1. **绑定自己的域名**（阿里云/腾讯云买个 `.cn` 域名，一年几十块）
2. **接入数据库**（用 Firebase 免费版保存学习记录，换手机不丢失）
3. **添加发音评测**（接入 Web Speech API 的语音识别）

需要我帮你做哪一步？
