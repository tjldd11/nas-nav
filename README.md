# NAS 导航主页 (Unraid Docker 版)

轻量、零外部依赖的 NAS 导航主页，专为 **Unraid Docker** 设计：

- **自定义应用图标与大小**：支持内置 SVG 图标库、外链图标 URL、本地图片上传、Emoji/文字；支持每张卡片独立设置大小（`1×1`、`2×1`、`2×2`）及图标尺寸（小 / 中 / 大 / 特大）。
- **内网 / 公网一键切换**：顶部支持 `内网` / `公网` / `自动` 三档切换。`自动` 模式会根据当前访问地址（内网 IP / `.local` / 域名）自动匹配，并可在每台设备独立记忆偏好；单边未配置时自动回退并提示。
- **自定义背景图**：支持内置渐变、外链壁纸、本地图片上传（持久化保存在 `/app/data/uploads`），并可调节背景模糊度与遮罩暗度。
- **自适应双端布局**：电脑横屏多列网格 + 手机竖屏 3 列自适应布局，适配触控热区与全面屏安全区。
- **极简高效**：纯 Node.js 原生 HTTP 服务 + 静态前端，镜像体积小、内存占用低，所有配置与上传图片保存在 `/app/data`。

---

## Unraid 部署方式（支持版本显示「最新」与在线更新）

1. 在 Unraid WebUI 右上角打开 **Terminal**，直接拉取镜像并运行：

```bash
docker pull ghcr.io/tjldd11/nas-nav:latest

docker run -d \
  --name nas-nav \
  --restart unless-stopped \
  -p 3000:3000 \
  -v /mnt/user/appdata/nas-nav:/app/data \
  ghcr.io/tjldd11/nas-nav:latest
```

2. 浏览器访问 `http://<你的Unraid_IP>:3000` 即可使用。

> **为什么以前显示「不可用」？**
> Unraid 的「版本：最新 / 更新可用」是通过对比远程仓库（GHCR / Docker Hub）的镜像摘要来判断的；本地 `docker build` 的镜像没有关联远程仓库，所以会显示「不可用」。改用 `ghcr.io/tjldd11/nas-nav:latest` 后，Unraid 即可正常显示 **最新** 并在代码更新后支持一键 **应用更新**。
>
> 提示：你也可以将 [unraid-template.xml](unraid-template.xml) 复制到 `/boot/config/plugins/dockerMan/templates-user/my-nas-nav.xml`，即可在 Unraid Docker 页面的「Add Container -> Template」中直接管理。

### 方式二：Docker Compose

```bash
docker compose up -d --build
```
