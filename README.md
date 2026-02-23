# 星辰守护者 (Star Guardian)

一款高品质H5塔防游戏，采用Phaser 3引擎开发。

## 游戏特性

- **5种防御塔**: 激光塔、炮台塔、冰霜塔、雷电塔、火焰塔
- **8种敌人**: 普通怪、精英怪、加速怪、飞行怪、装甲怪、暗影怪、治疗怪、BOSS
- **4个技能**: 导弹支援、冰冻陷阱、急救术、闪电链
- **8个关卡**: 2个章节，多种难度
- **商业化系统**: 商城、成就、订阅、战令

## 运行方式

### 使用本地服务器

1. 安装Python (如果未安装)
2. 在项目目录运行:
   ```bash
   python -m http.server 8000
   ```
3. 浏览器访问: http://localhost:8000

### 使用Node.js

1. 安装http-server:
   ```bash
   npm install -g http-server
   ```
2. 运行:
   ```bash
   http-server .
   ```
3. 浏览器访问显示的地址

## 项目结构

```
star-guardian/
├── index.html          # 游戏入口
├── src/
│   ├── main.js         # 游戏主配置
│   ├── scenes/         # 游戏场景
│   │   ├── BootScene.js
│   │   ├── MenuScene.js
│   │   ├── GameScene.js
│   │   ├── LevelSelectScene.js
│   │   ├── AchievementScene.js
│   │   ├── ShopScene.js
│   │   └── SettingsScene.js
│   ├── data/           # 游戏数据
│   │   ├── levels.js
│   │   └── towers.js
│   └── utils/          # 工具类
│       ├── AudioManager.js
│       └── helpers.js
├── assets/             # 资源目录
└── docs/               # 文档
```

## 技术栈

- **Phaser 3.60** - 游戏引擎
- **ES6+** - JavaScript
- **Canvas** - 渲染

## 开发计划

- [x] 基础塔防玩法
- [x] 多种防御塔
- [x] 多种敌人
- [x] 技能系统
- [x] 关卡系统
- [x] 商城系统
- [x] 成就系统
- [ ] 音效系统
- [ ] 社交系统
- [ ] 公会系统

## 许可证

MIT License
