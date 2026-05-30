# Thai Local Restaurant Trilingual E-Menu Demo

一个可以直接部署到 Vercel 的静态网页 Demo，用于向泰国本地餐厅老板展示三语电子菜单效果。

## 页面

- `/` 或 `/index.html`：默认泰语菜单页，适合作为二维码扫码入口
- `/th.html`：泰语菜单页
- `/en.html`：英文菜单页
- `/zh.html`：中文菜单页
- `/poster.html`：二维码桌贴 / 海报展示页

## 部署到 Vercel

1. 将整个项目文件夹上传到 GitHub 仓库。
2. 打开 Vercel，选择 Add New Project。
3. 导入 GitHub 仓库。
4. Framework Preset 选择 Other。
5. Build Command 留空。
6. Output Directory 留空或填写 `.`。
7. 点击 Deploy。

## 修改餐厅信息

主要修改 `app.js`：

- `copy`：三种语言的页面文案、营业时间、地址、Wi-Fi、分类名
- `dishes`：菜品名称、描述、价格、辣度、标签、图片

主要修改 `styles.css`：

- `:root` 中的品牌色
- 卡片、按钮、背景、圆角、阴影等视觉样式

## 图片说明

当前 Demo 使用 Unsplash 远程图片作为占位图。正式商家版本建议替换为餐厅真实环境图与真实菜品图。
