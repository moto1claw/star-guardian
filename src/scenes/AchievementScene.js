export class AchievementScene extends Phaser.Scene {
    constructor() {
        super({ key: 'AchievementScene' });
        this.achievements = [
            { id: 'first_blood', title: '初战告捷', desc: '通关第1关', reward: 100, unlocked: true },
            { id: 'five_stars', title: '五星上将', desc: '获得5颗星', reward: 200, unlocked: true },
            { id: 'tower_master', title: '塔王', desc: '建造50座塔', reward: 300, unlocked: false },
            { id: 'enemy_slayer', title: '屠魔战士', desc: '击杀1000个敌人', reward: 500, unlocked: false },
            { id: 'perfect_clear', title: '完美通关', desc: '无伤通过任意关卡', reward: 400, unlocked: false },
            { id: 'speed_runner', title: '速通达人', desc: '3分钟内通关第1关', reward: 250, unlocked: false },
            { id: 'no_lose', title: '不死神话', desc: '单局不失血', reward: 500, unlocked: false },
            { id: 'collection_master', title: '收藏家', desc: '拥有所有塔的皮肤', reward: 1000, unlocked: false },
            { id: 'richest', title: '富甲一方', desc: '累计拥有10000金币', reward: 300, unlocked: false },
            { id: 'warrior', title: '战神', desc: '通关全部关卡', reward: 2000, unlocked: false }
        ];
    }

    create() {
        this.createBackground();
        this.createTitle();
        this.createAchievementList();
        this.createBackButton();
    }

    createBackground() {
        const { width, height } = this.cameras.main;
        
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x1a1a3a, 0x1a1a3a, 1);
        bg.fillRect(0, 0, width, height);
    }

    createTitle() {
        const { width } = this.cameras.main;
        
        const title = this.add.text(width / 2, 50, '成就', {
            fontSize: '36px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        title.setStroke('#ffaa00', 4);

        const progress = this.achievements.filter(a => a.unlocked).length;
        const progressText = this.add.text(width / 2, 95, `${progress}/${this.achievements.length} 已完成`, {
            fontSize: '16px',
            color: '#88aa88'
        }).setOrigin(0.5);
    }

    createAchievementList() {
        const startY = 140;
        
        this.achievements.forEach((achievement, index) => {
            const y = startY + index * 55;
            this.createAchievementItem(achievement, y, index);
        });
    }

    createAchievementItem(achievement, y, index) {
        const { width } = this.cameras.main;
        
        const container = this.add.container(width / 2, y);
        
        const bg = this.add.graphics();
        
        if (achievement.unlocked) {
            bg.fillStyle(0x224422, 0.8);
            bg.fillRoundedRect(-550, -22, 1100, 44, 8);
            bg.lineStyle(2, 0x44aa44, 0.8);
            bg.strokeRoundedRect(-550, -22, 1100, 44, 8);
        } else {
            bg.fillStyle(0x222233, 0.8);
            bg.fillRoundedRect(-550, -22, 1100, 44, 8);
            bg.lineStyle(1, 0x444455, 0.5);
            bg.strokeRoundedRect(-550, -22, 1100, 44, 8);
        }

        const icon = this.add.text(-500, 0, achievement.unlocked ? '🏆' : '🔒', {
            fontSize: '24px'
        }).setOrigin(0.5);

        const title = this.add.text(-440, -8, achievement.title, {
            fontSize: '16px',
            fontFamily: 'Microsoft YaHei',
            color: achievement.unlocked ? '#ffffff' : '#666666',
            fontStyle: 'bold'
        }).setOrigin(0, 0.5);

        const desc = this.add.text(-440, 10, achievement.desc, {
            fontSize: '12px',
            color: achievement.unlocked ? '#88aa88' : '#555555'
        }).setOrigin(0, 0.5);

        const reward = this.add.text(450, 0, `💎${achievement.reward}`, {
            fontSize: '14px',
            color: achievement.unlocked ? '#ffcc00' : '#555555'
        }).setOrigin(0.5);

        container.add([bg, icon, title, desc, reward]);
        container.setSize(1100, 44);
        container.setDepth(10);

        container.setInteractive({ useHandCursor: achievement.unlocked });
        
        if (achievement.unlocked) {
            container.on('pointerover', () => {
                bg.clear();
                bg.fillStyle(0x335533, 0.9);
                bg.fillRoundedRect(-550, -22, 1100, 44, 8);
                bg.lineStyle(2, 0x66cc66, 1);
                bg.strokeRoundedRect(-550, -22, 1100, 44, 8);
            });
            
            container.on('pointerout', () => {
                bg.clear();
                bg.fillStyle(0x224422, 0.8);
                bg.fillRoundedRect(-550, -22, 1100, 44, 8);
                bg.lineStyle(2, 0x44aa44, 0.8);
                bg.strokeRoundedRect(-550, -22, 1100, 44, 8);
            });
        }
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
