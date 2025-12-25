#!/bin/bash
set -Eeuo pipefail

WORK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$WORK_DIR/ten-thousand-hours"

echo "开始构建一万小时技能挑战社区..."

# 检查 Node.js 版本
echo "检查 Node.js 版本..."
node --version
npm --version

# 清理缓存
echo "清理缓存..."
rm -rf node_modules/.cache
rm -rf .next

# 安装依赖
echo "安装依赖..."
npm install

# 构建项目
echo "构建项目..."
npm run build

echo "构建完成！"