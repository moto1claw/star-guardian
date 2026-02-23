export class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    create() {
        this.createGraphics();
        this.loadFonts();
        
        this.time.delayedCall(1500, () => {
            this.scene.start('MenuScene');
        });
    }

    createGraphics() {
        const { width, height } = this.cameras.main;
        
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x1a1a3a, 0x1a1a3a, 1);
        bg.fillRect(0, 0, width, height);

        const title = this.add.text(width / 2, height / 2 - 50, '星辰守护者', {
            fontSize: '56px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        title.setStroke('#4444ff', 4);

        const subtitle = this.add.text(width / 2, height / 2 + 20, 'Star Guardian', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#88aaff'
        }).setOrigin(0.5);

        const loadingBar = this.add.graphics();
        loadingBar.fillStyle(0x333366, 0.8);
        loadingBar.fillRoundedRect(width / 2 - 150, height / 2 + 80, 300, 20, 10);
        
        const loadingProgress = this.add.graphics();
        
        this.tweens.add({
            targets: { value: 0 },
            value: 1,
            duration: 1000,
            onUpdate: (tween) => {
                loadingProgress.clear();
                loadingProgress.fillStyle(0x4488ff, 1);
                loadingProgress.fillRoundedRect(width / 2 - 145, height / 2 + 83, 290 * tween.getValue(), 14, 7);
            }
        });

        for (let i = 0; i < 50; i++) {
            const star = this.add.circle(
                Phaser.Math.Between(0, width),
                Phaser.Math.Between(0, height),
                Phaser.Math.Between(1, 3),
                0xffffff,
                Math.random() * 0.8
            );
            this.tweens.add({
                targets: star,
                alpha: { from: star.alpha, to: 0.2 },
                duration: Phaser.Math.Between(500, 2000),
                yoyo: true,
                repeat: -1
            });
        }
    }

    loadFonts() {
        this.add.text(-100, -100, '', { fontFamily: 'Microsoft YaHei' });
    }
}
