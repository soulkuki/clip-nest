# Clip Nest Server

独立的解析后端服务。前端提交分享链接，服务端解析公开页面中的媒体地址，并返回前端现有的 `ParseApiResponse` 结构。

## Commands

```bash
pnpm install
pnpm dev
```

默认监听 `http://127.0.0.1:8787`。

## API

### `POST /api/parse`

```json
{
  "url": "https://example.com/share"
}
```

返回：

```json
{
  "type": "video",
  "platform": "抖音",
  "title": "标题",
  "author": {
    "name": "作者"
  },
  "coverUrl": "http://127.0.0.1:8787/api/media/...",
  "videoUrl": "http://127.0.0.1:8787/api/media/...",
  "images": []
}
```

### `GET /api/media/:id`

短时媒体代理。资源默认 15 分钟过期，可通过 `MEDIA_TTL_SECONDS` 调整。

## Notes

- 只解析公开内容。
- 不处理登录态、私密内容、DRM、权限绕过或长期存储。
- 抖音、小红书、X、Instagram 的页面结构都可能变化，后续平台适配集中修改 `src/adapters/`。
- 小程序上线时，前端 `API_BASE_URL` 必须换成 HTTPS 后端域名，并在平台后台配置 `request` 和 `downloadFile` 合法域名。
