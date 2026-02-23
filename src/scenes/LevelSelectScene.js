import { LEVELS } from '../data/levels.js';

export class LevelSelectScene extends Phaser.Scene {
    constructor() {
        super({ key: 'LevelSelectScene' });
        this.levels = LEVELS;
        this.maxUnlockedLevel = 2;
    }

    create() {
        this.createBackground();
        this.createTitle();
        this.createLevelGrid();
        this.createBackButton();
    }

    createBackground() {
        const { width, height } = this.cameras.main;
        
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x1a1a3a, 0x1a1a3a, 1);
        bg.fillRect(0, 0, width, height);

        for (let i = 0; i < 60; i++) {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);
            const star = this.add.circle(x, y, Phaser.Math.Between(1, 2), 0xffffff, Math.random() * 0.6 + 0.2);
            this.tweens.add({
                targets: star,
                alpha: { from: star.alpha, to: star.alpha * 0.3 },
                duration: Phaser.Math.Between(1000, 3000),
                yoyo: true,
                repeat: -1
            });
        }
    }

    createTitle() {
        const { width } = this.cameras.main;
        
        const title = this.add.text(width / 2, 50, '选择关卡', {
            fontSize: '36px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        title.setStroke('#6688ff', 4);
    }

    createLevelGrid() {
        const { width } = this.cameras.main;
        const startX = 180;
        const startY = 150;
        const spacingX = 160;
        const spacingY = 140;

        this.levels.forEach((level, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            const x = startX + col * spacingX;
            const y = startY + row * spacingY;

            this.createLevelButton(x, y, level, index < this.maxUnlockedLevel);
        });
    }

    createLevelButton(x, y, level, unlocked) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        
        if (unlocked) {
            bg.fillStyle(0x2255aa, 0.9);
            bg.fillRoundedRect(-60, -50, 120, 100, 12);
            bg.lineStyle(3, 0x4488ff, 1);
            bg.strokeRoundedRect(-60, -50, 120, 100, 12);
        } else {
            bg.fillStyle(0x333344, 0.9);
            bg.fillRoundedRect(-60, -50, 120, 100, 12);
            bg.lineStyle(2, 0x555566, 1);
            bg.strokeRoundedRect(-60, -50, 120, 100, 12);
        }

        const levelNum = this.add.text(0, -25, `第${level.id}关`, {
            fontSize: '20px',
            fontFamily: 'Microsoft YaHei',
            color: unlocked ? '#ffffff' : '#666666',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const levelName = this.add.text(0, 5, level.name, {
            fontSize: '12px',
            fontFamily: 'Microsoft YaHei',
            color: unlocked ? '#88aaff' : '#555566'
        }).setOrigin(0.5);

        const stars = this.add.text(0, 30, unlocked ? '⭐⭐⭐' : '🔒🔒🔒', {
            fontSize: '14px'
        }).setOrigin(0.5);

        container.add([bg, levelNum, levelName, stars]);
        container.setSize(120, 100);
        container.setDepth(10);

        if (unlocked) {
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
                    scale: { from: 0.9, to: 1 },
                    duration: 100,
                    onComplete: () => {
                        this.cameras.main.fadeOut(300, 0, 0, 0);
                        this.time.delayedCall(300, () => {
                            this.scene.start('GameScene', { levelId: level.id });
                        });
                    }
                });
            });
        }

        return container;
    }

    createBackButton() {
        const { width, height } = this.cameras.main;
        
        const btn = this.add.container(80, height - 40);
        
        const bg = this.add.graphics();
        bg.fillStyle(0x6644aa, 0.8);
        bg.fillRoundedRect(-40, -20, 80, 40, 8);
        
        const text = this.add.text(0, 0, '← 返回', {
            fontSize: '16px',
            color: '#ffffff'
        }).setOrigin(0.5);
        
        btn.add([bg, text]);
        btn.setInteractive({ useHandCursor: true });
        
        btn.on('pointerdown', () => {
            this.cameras.main.fadeOut(300, 0, 0, 0);
            this.time.delayedCall(300, () => {
                this.scene.start('MenuScene');
            });
        });
    }
}
