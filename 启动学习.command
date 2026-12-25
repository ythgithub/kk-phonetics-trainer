#!/bin/zsh
cd "$(dirname "$0")" || exit 1
PORT=8765

echo "=========================================="
echo "  美式 KK 音标 + 自然拼读 本地学习服务"
echo "  访问地址: http://localhost:${PORT}"
echo "  按 Ctrl + C 可随时停止服务"
echo "=========================================="

# 如果端口未占用则启动本地静态服务
if ! lsof -i :${PORT} >/dev/null 2>&1; then
  (sleep 1 && open -a "Google Chrome" "http://localhost:${PORT}" 2>/dev/null || open "http://localhost:${PORT}") &
  python3 -m http.server ${PORT} --bind 127.0.0.1
else
  echo "检测到端口 ${PORT} 已在运行，直接为你打开浏览器..."
  open -a "Google Chrome" "http://localhost:${PORT}" 2>/dev/null || open "http://localhost:${PORT}"
fi
