export class SettingsScene extends Phaser.Scene {
    constructor() {
        super({ key: 'SettingsScene' });
        this.settings = {
            musicVolume: 0.7,
            sfxVolume: 0.8,
            quality: 'high',
            vibration: true,
            notifications: true
        };
    }

    create() {
        this.createBackground();
        this.createTitle();
        this.createSettingsList();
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
        
        const title = this.add.text(width / 2, 50, '设置', {
            fontSize: '36px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        title.setStroke('#66aaff', 4);
    }

    createSettingsList() {
        const { width } = this.cameras.main;
        const startY = 130;
        
        const settingsItems = [
            { id: 'musicVolume', label: '音乐音量', type: 'slider', value: this.settings.musicVolume, min: 0, max: 1 },
            { id: 'sfxVolume', label: '音效音量', type: 'slider', value: this.settings.sfxVolume, min: 0, max: 1 },
            { id: 'quality', label: '画质', type: 'toggle', options: ['low', 'medium', 'high'], value: this.settings.quality },
            { id: 'vibration', label: '震动反馈', type: 'toggle', value: this.settings.vibration },
            { id: 'notifications', label: '推送通知', type: 'toggle', value: this.settings.notifications }
        ];

        settingsItems.forEach((item, index) => {
            this.createSettingItem(width / 2, startY + index * 90, item);
        });
    }

    createSettingItem(x, y, item) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        bg.fillStyle(0x222244, 0.9);
        bg.fillRoundedRect(-500, -35, 1000, 70, 10);
        bg.lineStyle(1, 0x4466aa, 0.5);
        bg.strokeRoundedRect(-500, -35, 1000, 70, 10);

        const label = this.add.text(-450, 0, item.label, {
            fontSize: '18px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff'
        }).setOrigin(0, 0.5);

        container.add([bg, label]);

        if (item.type === 'slider') {
            const slider = this.createSlider(item.value, item.min, item.max, (value) => {
                this.settings[item.id] = value;
            });
            slider.x = 200;
            container.add(slider);
        } else if (item.type === 'toggle') {
            const toggle = this.createToggle(item.value, item.options, (value) => {
                this.settings[item.id] = value;
            });
            toggle.x = 200;
            container.add(toggle);
        }
    }

    createSlider(value, min, max, onChange) {
        const container = this.add.container(0, 0);
        
        const track = this.add.graphics();
        track.fillStyle(0x333355, 1);
        track.fillRoundedRect(-150, -8, 300, 16, 8);
        
        const fill = this.add.graphics();
        fill.fillStyle(0x4488ff, 1);
        fill.fillRoundedRect(-150, -8, 300 * value, 16, 8);
        
        const thumb = this.add.graphics();
        thumb.fillStyle(0xffffff, 1);
        thumb.fillCircle(-150 + 300 * value, 0, 12);
        thumb.lineStyle(2, 0x4488ff, 1);
        thumb.strokeCircle(-150 + 300 * value, 0, 12);

        container.add([track, fill, thumb]);
        container.setSize(300, 16);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerdown', (pointer) => {
            this.updateSlider(pointer.x, container, fill, thumb, min, max, onChange);
        });
        
        container.on('pointermove', (pointer) => {
            if (pointer.isDown) {
                this.updateSlider(pointer.x, container, fill, thumb, min, max, onChange);
            }
        });

        return container;
    }

    updateSlider(pointerX, container, fill, thumb, min, max, onChange) {
        const localX = pointerX - container.x + 150;
        const value = Math.max(0, Math.min(1, localX / 300));
        
        fill.clear();
        fill.fillStyle(0x4488ff, 1);
        fill.fillRoundedRect(-150, -8, 300 * value, 16, 8);
        
        thumb.clear();
        thumb.fillStyle(0xffffff, 1);
        thumb.fillCircle(-150 + 300 * value, 0, 12);
        thumb.lineStyle(2, 0x4488ff, 1);
        thumb.strokeCircle(-150 + 300 * value, 0, 12);
        
        onChange(value);
    }

    createToggle(value, options, onChange) {
        const container = this.add.container(0, 0);
        
        if (options) {
            options.forEach((option, index) => {
                const btn = this.add.container(-80 + index * 80, 0);
                
                const bg = this.add.graphics();
                if (value === option) {
                    bg.fillStyle(0x4488ff, 1);
                    bg.fillRoundedRect(-35, -18, 70, 36, 6);
                } else {
                    bg.fillStyle(0x333355, 1);
                    bg.fillRoundedRect(-35, -18, 70, 36, 6);
                }
                
                const text = this.add.text(0, 0, option.toUpperCase(), {
                    fontSize: '12px',
                    color: value === option ? '#ffffff' : '#888888'
                }).setOrigin(0.5);
                
                btn.add([bg, text]);
                btn.setInteractive({ useHandCursor: true });
                
                btn.on('pointerdown', () => onChange(option));
                
                container.add(btn);
            });
        } else {
            const bg = this.add.graphics();
            bg.fillStyle(value ? 0x44aa44 : 0x333355, 1);
            bg.fillRoundedRect(-30, -15, 60, 30, 15);
            
            const indicator = this.add.graphics();
            indicator.fillStyle(0xffffff, 1);
            indicator.fillCircle(value ? 15 : -15, 0, 11);
            
            container.add([bg, indicator]);
            container.setSize(60, 30);
            container.setInteractive({ useHandCursor: true });
            
            container.on('pointerdown', () => {
                const newValue = !value;
                bg.clear();
                bg.fillStyle(newValue ? 0x44aa44 : 0x333355, 1);
                bg.fillRoundedRect(-30, -15, 60, 30, 15);
                
                indicator.clear();
                indicator.fillStyle(0xffffff, 1);
                indicator.fillCircle(newValue ? 15 : -15, 0, 11);
                
                onChange(newValue);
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
