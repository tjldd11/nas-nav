# NAS 导航主页 (Unraid Docker 版)

轻量、零外部依赖的 NAS 导航主页，专为 **Unraid Docker** 设计：

- **自定义应用图标与大小**：支持内置 SVG 图标库、外链图标 URL、本地图片上传、Emoji/文字；支持每张卡片独立设置大小（`1×1`、`2×1`、`2×2`）及图标尺寸（小 / 中 / 大 / 特大）。
- **内网 / 公网一键切换**：顶部支持 `内网` / `公网` / `自动` 三档切换。`自动` 模式会根据当前访问地址（内网 IP / `.local` / 域名）自动匹配，并可在每台设备独立记忆偏好；单边未配置时自动回退并提示。
- **自定义背景图**：支持内置渐变、外链壁纸、本地图片上传（持久化保存在 `/app/data/uploads`），并可调节背景模糊度与遮罩暗度。
- **自适应双端布局**：电脑横屏多列网格 + 手机竖屏 3 列自适应布局，适配触控热区与全面屏安全区。
- **极简高效**：纯 Node.js 原生 HTTP 服务 + 静态前端，镜像体积小、内存占用低，所有配置与上传图片保存在 `/app/data`。

---

## Unraid 部署方式

### 方式一：在 Unraid 终端构建并运行（推荐）

1. 将 `nas-nav` 目录上传到 Unraid（例如 `/mnt/user/appdata/nas-nav-src`）。
2. 在 Unraid WebUI 右上角打开 **Terminal**，构建镜像：

```bash
cd /mnt/user/appdata/nas-nav-src
docker build -t nas-nav:latest .
```

3. 运行容器（持久化目录映射到 `/mnt/user/appdata/nas-nav`）：

```bash
docker run -d \
  --name nas-nav \
  --restart unless-stopped \
  -p 3000:3000 \
  -v /mnt/user/appdata/nas-nav:/app/data \
  nas-nav:latest
```

4. 浏览器访问 `http://<你的Unraid_IP>:3000` 即可使用。

> 提示：你也可以将 `unraid-template.xml` 复制到 `/boot/config/plugins/dockerMan/templates-user/my-nas-nav.xml`，之后即可在 Unraid Docker 页面的「Add Container -> Template」中直接选择并管理容器（含 WebUI 快捷入口）。

### 方式二：Docker Compose

```bash
docker compose up -d --build
```
