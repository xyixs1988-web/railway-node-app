const http = require('http');

const port = process.env.PORT || 8080;

const infoPage = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Node 应用 · Railway 免费版验证</title>
<style>
  body { font-family: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
         margin: 0; min-height: 100vh; display: grid; place-items: center;
         background: #0f1115; color: #e8eaf0; }
  main { max-width: 560px; padding: 32px 24px; text-align: center; }
  h1 { font-size: 28px; margin: 0 0 12px; }
  p { color: #a7adbb; line-height: 1.7; margin: 8px 0; }
  code { background: #1c1f27; padding: 2px 8px; border-radius: 6px; color: #7ee2a8; }
</style>
</head>
<body>
<main>
  <h1>部署成功 ✅</h1>
  <p>这是一个普通的 Node.js 应用，部署在 Railway 免费试用上。</p>
  <p>根路径 <code>/</code> 返回 <code>ok</code>，本页是 <code>/info</code> 说明页。</p>
  <p>0 元 · 不绑卡 · 不选付费方案</p>
</main>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok');
    return;
  }

  if (url.pathname === '/info') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(infoPage);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('not found');
});

server.listen(port, () => {
  console.log(`listening on port ${port}`);
});
