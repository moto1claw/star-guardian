export class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        this.createBackground();
        this.createTitle();
        this.createButtons();
        this.createStars();
    }

    createBackground() {
        const { width, height } = this.cameras.main;
        
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x1a1a3a, 0x1a1a3a, 1);
        bg.fillRect(0, 0, width, height);
    }

    createTitle() {
        const { width, height } = this.cameras.main;
        
        const title = this.add.text(width / 2, 180, '星辰守护者', {
            fontSize: '64px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        title.setStroke('#6688ff', 6);

        this.tweens.add({
            targets: title,
            scale: { from: 1, to: 1.05 },
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        const subtitle = this.add.text(width / 2, 250, 'STAR GUARDIAN', {
            fontSize: '24px',
            fontFamily: 'Arial',
            color: '#88aaff',
            letterSpacing: 8
        }).setOrigin(0.5);
    }

    createButtons() {
        const { width, height } = this.cameras.main;
        
        const buttonConfigs = [
            { text: '开始游戏', y: 340, color: 0x4488ff, action: () => this.startGame() },
            { text: '关卡选择', y: 420, color: 0x44aa88, action: () => this.goToLevelSelect() },
            { text: '商城', y: 500, color: 0xff66aa, action: () => this.goToShop() },
            { text: '游戏说明', y: 580, color: 0x8866cc, action: () => this.showHelp() }
        ];

        buttonConfigs.forEach(config => {
            const btn = this.createButton(width / 2, config.y, config.text, config.color, config.action);
        });
        
        this.createTopButtons();
    }

    createTopButtons() {
        const { width } = this.cameras.main;
        
        const achievementBtn = this.createSmallButton(width - 230, 50, '🏆 成就', 0xffaa00, () => this.goToAchievement());
        const dailyBtn = this.createSmallButton(width - 140, 50, '📅 签到', 0x44cc44, () => this.goToDailyCheckIn());
        const settingsBtn = this.createSmallButton(width - 50, 50, '⚙️', 0x6688ff, () => this.goToSettings());
    }

    goToDailyCheckIn() {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.time.delayedCall(300, () => {
            this.scene.start('DailyCheckInScene');
        });
    }

    createSmallButton(x, y, text, color, callback) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        bg.fillStyle(color, 0.8);
        bg.fillRoundedRect(-50, -20, 100, 40, 8);
        
        const label = this.add.text(0, 0, text, {
            fontSize: '14px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff'
        }).setOrigin(0.5);
        
        container.add([bg, label]);
        container.setSize(100, 40);
        container.setInteractive({ useHandCursor: true });
        
        container.on('pointerover', () => {
            this.tweens.add({ targets: container, scale: 1.1, duration: 100 });
        });
        container.on('pointerout', () => {
            this.tweens.add({ targets: container, scale: 1, duration: 100 });
        });
        container.on('pointerdown', callback);
        
        return container;
    }

    goToLevelSelect() {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.time.delayedCall(300, () => {
            this.scene.start('LevelSelectScene');
        });
    }

    goToShop() {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.time.delayedCall(300, () => {
            this.scene.start('ShopScene');
        });
    }

    goToAchievement() {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.time.delayedCall(300, () => {
            this.scene.start('AchievementScene');
        });
    }

    goToSettings() {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.time.delayedCall(300, () => {
            this.scene.start('SettingsScene');
        });
    }

    createButton(x, y, text, color, callback) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        const width = 240;
        const height = 56;
        
        bg.fillStyle(color, 1);
        bg.fillRoundedRect(-width/2, -height/2, width, height, 12);
        
        bg.lineStyle(3, 0xffffff, 0.5);
        bg.strokeRoundedRect(-width/2, -height/2, width, height, 12);

        const label = this.add.text(0, 0, text, {
            fontSize: '24px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        container.add([bg, label]);
        container.setSize(width, height);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => {
            this.tweens.add({
                targets: container,
                scale: 1.1,
                duration: 150,
                ease: 'Power2'
            });
        });

        container.on('pointerout', () => {
            this.tweens.add({
                targets: container,
                scale: 1,
                duration: 150,
                ease: 'Power2'
            });
        });

        container.on('pointerdown', () => {
            this.tweens.add({
                targets: container,
                scale: 0.95,
                duration: 50,
                yoyo: true,
                onComplete: () => callback()
            });
        });

        return container;
    }

    createStars() {
        const { width, height } = this.cameras.main;
        
        for (let i = 0; i < 100; i++) {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);
            const radius = Phaser.Math.Between(1, 2.5);
            const alpha = Math.random() * 0.8 + 0.2;
            
            const star = this.add.circle(x, y, radius, 0xffffff, alpha);
            
            this.tweens.add({
                targets: star,
                alpha: { from: star.alpha, to: star.alpha * 0.3 },
                duration: Phaser.Math.Between(1000, 3000),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }
    }

    startGame() {
        this.cameras.main.fadeOut(500, 0, 0, 0);
        this.time.delayedCall(500, () => {
            this.scene.start('GameScene', { levelId: 1 });
        });
    }

    showHelp() {
        const { width, height } = this.cameras.main;
        
        const overlay = this.add.rectangle(width/2, height/2, width, height, 0x000000, 0.7);
        overlay.setInteractive();
        
        const panel = this.add.graphics();
        panel.fillStyle(0x1a1a3a, 0.95);
        panel.fillRoundedRect(200, 100, 880, 520, 20);
        panel.lineStyle(4, 0x4488ff, 1);
        panel.strokeRoundedRect(200, 100, 880, 520, 20);

        const helpText = [
            '游戏说明',
            '',
            '🎯 目标: 阻止敌人到达终点',
            '',
            '🏰 防御塔:',
            '  • 激光塔 - 高攻速，单体伤害',
            '  • 炮台塔 - 范围伤害',
            '  • 冰霜塔 - 减速敌人',
            '  • 雷电塔 - 连锁攻击',
            '  • 火焰塔 - 灼烧伤害',
            '',
            '💰 建造: 点击空地建造防御塔',
            '⬆️ 升级: 点击已建造的塔升级',
            '',
            '⚡ 技能: 底部按钮释放技能',
            '',
            '点击任意位置关闭'
        ];

        helpText.forEach((line, i) => {
            this.add.text(240, 140 + i * 28, line, {
                fontSize: i === 0 ? '32px' : '18px',
                fontFamily: 'Microsoft YaHei',
                color: i === 0 ? '#88aaff' : '#cccccc',
                fontStyle: i === 0 ? 'bold' : 'normal'
            });
        });

        overlay.once('pointerdown', () => {
            overlay.destroy();
            panel.destroy();
        });
    }
}
