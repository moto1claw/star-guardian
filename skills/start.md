# 开发环境启动 Skill

## 用途
用于快速启动游戏开发环境，运行测试和验证功能。

## 命令

### start
启动开发服务器:
```
./dev-env/init.sh
```

### status
查看当前开发状态:
```
cat dev-env/claude-progress.txt
```

### features
查看功能列表:
```
cat dev-env/feature_list.json | jq '.features[] | select(.passes==false) | {id, description, priority}'
```

### tests
运行语法检查:
```
for f in src/**/*.js; do node --check "$f" || echo "Error in $f"; done
```

### commit
提交当前更改:
```
git add . && git commit -m "描述本次更改"
```
