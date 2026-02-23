#!/bin/bash

# 星辰守护者 - 游戏启动脚本
# 用法: ./init.sh [port]

PORT=${1:-8080}
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=========================================="
echo "  星辰守护者 - Star Guardian"
echo "=========================================="
echo "项目目录: $PROJECT_DIR"
echo "启动端口: $PORT"
echo ""

# 检查端口是否被占用
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "⚠️  端口 $PORT 已被占用，尝试使用端口 $((PORT+1))"
    PORT=$((PORT+1))
fi

# 启动HTTP服务器
echo "🚀 启动开发服务器..."
cd "$PROJECT_DIR"
python3 -m http.server $PORT &

SERVER_PID=$!
echo "✅ 服务器已启动 (PID: $SERVER_PID)"
echo ""
echo "🌐 访问地址: http://localhost:$PORT"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "=========================================="

# 等待用户中断
trap "kill $SERVER_PID 2>/dev/null; echo ''; echo '🛑 服务器已停止'; exit 0" INT TERM

wait $SERVER_PID
