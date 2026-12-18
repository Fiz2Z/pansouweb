# PanSou Web

一个现代化、响应式的网盘资源搜索前端项目，基于 React + Vite + Tailwind CSS 构建，接入 [PanSou API](https://github.com/fish2018/pansou)。

仓库地址：`https://github.com/Fiz2Z/pansouweb`

## 项目亮点

- 响应式布局：移动端优先，适配桌面与平板
- 聚合搜索：支持多网盘与多类链接统一检索
- 持续回填：首轮返回后继续后台增量搜索，结果实时刷新
- 骨架屏加载：搜索中使用 Skeleton，减少等待焦虑
- 主题切换：支持浅色 / 深色模式
- 精选专题和推荐词均为本地配置，点击关键词后向 PanSou 发起搜索
- 搜索历史保存在当前浏览器中，最多保留 12 条，可逐条删除或清空
- PWA 支持：可安装到桌面，具备基础离线能力

## 支持的资源类型

- 网盘平台：百度网盘、阿里云盘、夸克网盘、光鸭云盘、天翼云盘、UC 网盘、115 网盘、PikPak、迅雷网盘、123 网盘、移动云盘、蓝奏云盘
- 其他链接：磁力链接（magnet）、Torrent、Thunder、ED2K

## 技术栈

- React 18
- Vite 5
- Tailwind CSS 3
- Lucide React
- Axios

## 本地开发

```bash
npm install
npm run dev
```

默认启动后访问 `http://localhost:3000`。开发服务器把 `/api` 请求转发到 `http://127.0.0.1:8888`，请单独启动 PanSou 后端或配置已有服务的地址。

## 生产构建

```bash
npm run build
npm run preview
```

## 环境变量

Vite 开发与预览服务器读取 `VITE_API_DOMAIN`。修改后重启服务器。浏览器始终发起同源请求，生产环境需反向代理 `/api/`。

开发环境可在项目根目录创建 `.env`：

```bash
VITE_API_DOMAIN=localhost
```

你也可以使用完整 URL（包含协议和端口）：

```bash
VITE_API_DOMAIN=https://your-domain.com:8888
```

只填写域名时使用 HTTP 和端口 8888。当前搜索页面适用于无需前端登录的 PanSou 服务。

## Docker 部署

```bash
docker-compose up -d --build
```

部署后默认访问：`http://localhost:3000`

默认 Nginx 配置要求在容器网络中可访问 `http://pansou:8888`。如需更换地址，请修改 `nginx.conf` 中的 `proxy_pass` 并重新构建镜像。

## 目录结构

```text
src/
  components/
    Header.jsx
    Discover.jsx
    Dialog.jsx
    HistoryModal.jsx
    SearchForm.jsx
    SearchResults.jsx
    SettingsModal.jsx
    AboutModal.jsx
    ThemeToggle.jsx
    PWAInstallPrompt.jsx
    Footer.jsx
  contexts/
    ThemeContext.jsx
  hooks/
    useSearch.js
    useStoredList.js
    useDialogAccessibility.js
  services/
    api.js
  cloudTypes.js
  App.jsx
  main.jsx
  index.css
```

## 使用说明

1. 点击搜索框左侧的“全部类型”可多选资源类型
2. 输入关键词或从专题、历史记录中选择关键词发起搜索
3. 点击结果上方的类型标签切换平台，手机上可左右滑动标签栏
4. 点击“直达”打开网盘地址，或直接复制链接和提取码

## 开源致谢

- [fish2018/pansou](https://github.com/fish2018/pansou)
- React / Vite / Tailwind CSS / Lucide

## License

MIT
