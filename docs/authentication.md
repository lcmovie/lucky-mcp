# OpenToken 认证

Lucky 3.0.0 网页说明支持两种方式：

```http
openToken: <token>
```

或查询参数 `openToken=<token>`。lucky-mcp 固定使用请求头，避免 Token 出现在 URL、代理访问日志和浏览器历史中。

Token 只从 `LUCKY_OPEN_TOKEN` 读取，不写入日志、工具返回值、接口目录或测试快照。错误响应会递归脱敏。

OpenToken 是高权限凭据。建议：

- 仅通过 HTTPS 连接 Lucky；
- 不把 Token 写进仓库；
- 不在 Issue 或聊天截图中展示；
- 怀疑泄露时立即在 Lucky 中轮换；
- 检查当前 Lucky 版本显示的 OpenToken 使用条款。
