export class ShopScene extends Phaser.Scene {
    constructor() {
        super({ key: 'ShopScene' });
        this.selectedTab = 'items';
        
        this.shopItems = {
            items: [
                { id: 'gold_1000', name: '金币袋(1000)', price: 60, icon: '💰', desc: '获得1000金币' },
                { id: 'gold_5000', name: '金币箱(5000)', price: 280, icon: '💰', desc: '获得5000金币' },
                { id: 'gem_100', name: '钻石袋(100)', price: 60, icon: '💎', desc: '获得100钻石' },
                { id: 'gem_500', name: '钻石箱(500)', price: 280, icon: '💎', desc: '获得500钻石' },
                { id: 'stamina', name: '体力药水', price: 30, icon: '⚡', desc: '恢复5点体力' },
                { id: 'radar', name: '雷达(本局)', price: 50, icon: '📡', desc: '显示敌人10秒' }
            ],
            skins: [
                { id: 'skin_laser_blue', name: '激光塔-蓝色等离子', price: 200, icon: '⚡', tower: 'laser', bonus: '+10%攻速' },
                { id: 'skin_cannon_nuke', name: '炮台塔-核弹头', price: 300, icon: '💣', tower: 'cannon', bonus: '+15%伤害' },
                { id: 'skin_frost_storm', name: '冰霜塔-极寒风暴', price: 250, icon: '❄️', tower: 'frost', bonus: '+20%减速' },
                { id: 'skin_thunder_dragon', name: '雷电塔-神龙', price: 350, icon: '🐉', tower: 'thunder', bonus: '+1链' },
                { id: 'skin_fire_dragon', name: '火焰塔-神凤', price: 350, icon: '🔥', tower: 'fire', bonus: '+20%灼烧' }
            ],
            subscription: [
                { id: 'monthly_gold', name: '黄金月卡', price: 3000, icon: '👑', period: '30天', benefits: ['金币+50%/天', '专属表情', '每日50钻'] },
                { id: 'monthly_platinum', name: '铂金月卡', price: 9800, icon: '💎', period: '30天', benefits: ['全伤害+10%', '专属皮肤', '每日100钻'] }
            ]
        };
        
        this.userData = {
            gold: 5000,
            gems: 500,
            ownedItems: ['gold_1000'],
            ownedSkins: []
        };
    }

    create() {
        this.createBackground();
        this.createTitle();
        this.createCurrencyDisplay();
        this.createTabs();
        this.createShopList();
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
        
        const title = this.add.text(width / 2, 40, '商城', {
            fontSize: '36px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        title.setStroke('#ff66aa', 4);
    }

    createCurrencyDisplay() {
        this.goldText = this.add.text(20, 20, `💰 ${this.userData.gold}`, {
            fontSize: '18px',
            color: '#ffcc00'
        });
        
        this.gemText = this.add.text(140, 20, `💎 ${this.userData.gems}`, {
            fontSize: '18px',
            color: '#66aaff'
        });
    }

    createTabs() {
        const { width } = this.cameras.main;
        const tabs = [
            { key: 'items', label: '道具', x: 300 },
            { key: 'skins', label: '皮肤', x: 500 },
            { key: 'subscription', label: '订阅', x: 700 }
        ];

        tabs.forEach(tab => {
            this.createTabButton(tab.x, 80, tab.key, tab.label);
        });
    }

    createTabButton(x, y, key, label) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        if (this.selectedTab === key) {
            bg.fillStyle(0xff66aa, 0.8);
            bg.fillRoundedRect(-60, -20, 120, 40, 8);
        } else {
            bg.fillStyle(0x333355, 0.8);
            bg.fillRoundedRect(-60, -20, 120, 40, 8);
        }

        const text = this.add.text(0, 0, label, {
            fontSize: '16px',
            color: '#ffffff'
        }).setOrigin(0.5);

        container.add([bg, text]);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerdown', () => {
            this.selectedTab = key;
            this.refreshTabs();
            this.refreshShopList();
        });
    }

    refreshTabs() {
        const tabs = [
            { key: 'items', x: 300 },
            { key: 'skins', x: 500 },
            { key: 'subscription', x: 700 }
        ];
        
        tabs.forEach((tab, index) => {
            const container = this.scene.scenes[0].scene.get('ShopScene').children.list.find(c => c.type === 'Container' && c.x === tab.x);
            if (container) {
                const bg = container.list[0];
                bg.clear();
                if (this.selectedTab === tab.key) {
                    bg.fillStyle(0xff66aa, 0.8);
                    bg.fillRoundedRect(-60, -20, 120, 40, 8);
                } else {
                    bg.fillStyle(0x333355, 0.8);
                    bg.fillRoundedRect(-60, -20, 120, 40, 8);
                }
            }
        });
    }

    createShopList() {
        this.shopListContainer = this.add.container(0, 120);
        this.refreshShopList();
    }

    refreshShopList() {
        this.shopListContainer.removeAll(true);
        
        const items = this.shopItems[this.selectedTab] || [];
        const startY = 10;
        
        items.forEach((item, index) => {
            const y = startY + index * 90;
            this.createShopItem(item, y, index);
        });
    }

    createShopItem(item, y, index) {
        const { width } = this.cameras.main;
        const isOwned = this.userData.ownedItems.includes(item.id) || this.userData.ownedSkins.includes(item.id);
        
        const container = this.add.container(width / 2, y);
        
        const bg = this.add.graphics();
        bg.fillStyle(0x222244, 0.9);
        bg.fillRoundedRect(-550, -35, 1100, 70, 10);
        bg.lineStyle(2, isOwned ? 0x44aa44 : 0x6644aa, 0.8);
        bg.strokeRoundedRect(-550, -35, 1100, 70, 10);

        const icon = this.add.text(-500, 0, item.icon, {
            fontSize: '32px'
        }).setOrigin(0.5);

        const name = this.add.text(-420, -15, item.name, {
            fontSize: '18px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff',
            fontStyle: 'bold'
        });

        const desc = this.add.text(-420, 10, item.desc || item.benefits?.join(' | ') || item.period, {
            fontSize: '12px',
            color: '#88aaff'
        });

        let price = item.price;
        let priceText;
        if (this.selectedTab === 'subscription') {
            priceText = this.add.text(480, 0, `¥${(price/100).toFixed(0)}`, {
                fontSize: '20px',
                color: '#ff6666',
                fontStyle: 'bold'
            }).setOrigin(0.5);
        } else {
            priceText = this.add.text(480, 0, `💎${price}`, {
                fontSize: '20px',
                color: '#66aaff',
                fontStyle: 'bold'
            }).setOrigin(0.5);
        }

        const buyBtn = this.add.container(380, 0);
        const btnBg = this.add.graphics();
        
        if (isOwned) {
            btnBg.fillStyle(0x44aa44, 0.9);
            btnBg.fillRoundedRect(-50, -20, 100, 40, 8);
            const btnText = this.add.text(0, 0, '已拥有', {
                fontSize: '14px',
                color: '#ffffff'
            }).setOrigin(0.5);
            buyBtn.add([btnBg, btnText]);
        } else {
            btnBg.fillStyle(0xff66aa, 0.9);
            btnBg.fillRoundedRect(-50, -20, 100, 40, 8);
            const btnText = this.add.text(0, 0, '购买', {
                fontSize: '14px',
                color: '#ffffff'
            }).setOrigin(0.5);
            buyBtn.add([btnBg, btnText]);
            
            buyBtn.setInteractive({ useHandCursor: true });
            buyBtn.on('pointerdown', () => this.buyItem(item));
        }

        container.add([bg, icon, name, desc, priceText, buyBtn]);
        container.setSize(1100, 70);
        this.shopListContainer.add(container);
    }

    buyItem(item) {
        if (this.userData.gems >= item.price || this.selectedTab === 'subscription') {
            if (this.selectedTab === 'subscription') {
                alert(`购买成功！\n${item.name}\n价格: ¥${item.price/100}`);
            } else {
                this.userData.gems -= item.price;
                if (this.selectedTab === 'skins') {
                    this.userData.ownedSkins.push(item.id);
                } else {
                    this.userData.ownedItems.push(item.id);
                }
                this.updateCurrencyDisplay();
                this.refreshShopList();
            }
        } else {
            this.showToast('钻石不足！');
        }
    }

    showToast(message) {
        const { width, height } = this.cameras.main;
        
        const toast = this.add.text(width / 2, height - 100, message, {
            fontSize: '18px',
            color: '#ff4444',
            backgroundColor: '#000000',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5);

        this.tweens.add({
            targets: toast,
            alpha: 0,
            y: toast.y - 50,
            duration: 1500,
            onComplete: () => toast.destroy()
        });
    }

    updateCurrencyDisplay() {
        this.goldText.setText(`💰 ${this.userData.gold}`);
        this.gemText.setText(`💎 ${this.userData.gems}`);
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
