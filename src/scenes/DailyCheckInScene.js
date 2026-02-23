export class DailyCheckInScene extends Phaser.Scene {
    constructor() {
        super({ key: 'DailyCheckInScene' });
        this.dailySystem = null;
    }

    create() {
        this.dailySystem = this.systemRegistry.dailySystem;
        this.status = this.dailySystem.getDailyStatus();
        
        this.createBackground();
        this.createCalendar();
        this.createClaimButton();
        this.createBackButton();
    }

    createBackground() {
        const { width, height } = this.cameras.main;
        
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x1a1a3a, 0x1a1a3a, 1);
        bg.fillRect(0, 0, width, height);
    }

    createCalendar() {
        const { width } = this.cameras.main;
        
        const title = this.add.text(width / 2, 50, '每日签到', {
            fontSize: '36px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        title.setStroke('#ffaa00', 4);

        const streakText = this.add.text(width / 2, 100, `连续签到: ${this.status.streak} 天`, {
            fontSize: '20px',
            color: '#ffcc00'
        }).setOrigin(0.5);

        const rewards = this.status.rewards;
        const startX = 240;
        const startY = 160;
        
        rewards.forEach((reward, index) => {
            const col = index % 7;
            const row = Math.floor(index / 7);
            const x = startX + col * 130;
            const y = startY + row * 130;
            
            const isToday = index === this.status.streak % 7;
            const isClaimed = index < this.status.streak % 7;
            
            this.createDayCard(x, y, index + 1, reward, isToday, isClaimed);
        });
    }

    createDayCard(x, y, day, reward, isToday, isClaimed) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        
        if (isClaimed) {
            bg.fillStyle(0x44aa44, 0.9);
        } else if (isToday) {
            bg.fillStyle(0xffaa00, 0.9);
        } else {
            bg.fillStyle(0x333355, 0.9);
        }
        
        bg.fillRoundedRect(-55, -55, 110, 110, 12);
        
        bg.lineStyle(3, isToday ? 0xffffff : (isClaimed ? 0x66cc66 : 0x555577), 1);
        bg.strokeRoundedRect(-55, -55, 110, 110, 12);

        const dayText = this.add.text(0, -35, `第${day}天`, {
            fontSize: '14px',
            color: '#ffffff'
        }).setOrigin(0.5);

        const goldText = this.add.text(0, -5, `💰${reward.gold}`, {
            fontSize: '16px',
            color: '#ffcc00'
        }).setOrigin(0.5);

        const gemText = this.add.text(0, 18, `💎${reward.gems}`, {
            fontSize: '16px',
            color: '#66aaff'
        }).setOrigin(0.5);

        let statusText = '';
        if (isClaimed) {
            statusText = this.add.text(0, 45, '✓', {
                fontSize: '20px',
                color: '#44ff44'
            }).setOrigin(0.5);
        } else if (isToday) {
            statusText = this.add.text(0, 45, '可领取', {
                fontSize: '14px',
                color: '#ffaa00'
            }).setOrigin(0.5);
        }
        
        if (reward.special) {
            const specialText = this.add.text(0, -25, reward.special, {
                fontSize: '10px',
                color: '#ff6666'
            }).setOrigin(0.5);
            container.add([bg, dayText, goldText, gemText, specialText, statusText].filter(Boolean));
        } else {
            container.add([bg, dayText, goldText, gemText, statusText].filter(Boolean));
        }
    }

    createClaimButton() {
        const { width, height } = this.cameras.main;
        
        const canClaim = this.status.canClaim;
        
        const btn = this.add.container(width / 2, 500);
        
        const bg = this.add.graphics();
        if (canClaim) {
            bg.fillStyle(0xffaa00, 1);
            bg.fillRoundedRect(-100, -30, 200, 60, 12);
        } else {
            bg.fillStyle(0x444444, 1);
            bg.fillRoundedRect(-100, -30, 200, 60, 12);
        }

        const text = this.add.text(0, 0, canClaim ? '领取奖励' : '明日再来', {
            fontSize: '24px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        btn.add([bg, text]);
        
        if (canClaim) {
            btn.setInteractive({ useHandCursor: true });
            
            btn.on('pointerdown', () => {
                this.claimReward();
            });
        }

        const btnText = this.add.text(width / 2, 560, canClaim ? '点击领取今日奖励' : '记得明天再来哦~', {
            fontSize: '14px',
            color: '#888888'
        }).setOrigin(0.5);
    }

    claimReward() {
        const result = this.dailySystem.claimReward();
        
        if (result.success) {
            const { width, height } = this.cameras.main;
            
            const rewardText = this.add.text(width / 2, height / 2, 
                `+${result.reward.gold}💰 +${result.reward.gems}💎`, {
                fontSize: '32px',
                color: '#ffcc00',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }).setOrigin(0.5);
            
            this.tweens.add({
                targets: rewardText,
                scale: { from: 0.5, to: 1.2 },
                alpha: { from: 1, to: 0 },
                y: rewardText.y - 100,
                duration: 2000,
                onComplete: () => {
                    rewardText.destroy();
                    this.scene.start('MenuScene');
                }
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
