# railway-node-app

一个最小的普通 Node.js 应用，用于验证 Railway 免费版（0 元 / 不绑卡 / 不选付费方案）部署流程。

- `GET /` → 返回 `ok`
- `GET /info` → 简单说明页

无第三方依赖。监听端口取环境变量 `PORT`，未设置时默认 `8080`。

## 本地运行

```bash
npm start
# 打开 http://localhost:8080/ 应返回 ok
```

## Railway 部署

1. 把本目录推到一个 GitHub 公开仓库。
2. 打开 railway.com，用 GitHub 登录（进入 30 天免费试用，不绑卡、不选付费方案）。
3. New Project → Deploy from GitHub repo → 选择该仓库。
4. 部署完成后在服务 Settings → Networking → Generate Domain 生成公开域名，目标端口选 8080（或 Railway 自动检测到的端口）。
5. 访问 `https://<域名>/` 返回 `ok` 即验收通过。
