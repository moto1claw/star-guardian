import { LEVELS, ENEMY_TYPES } from '../data/levels.js';
import { TOWER_TYPES, TOWER_UPGRADE } from '../data/towers.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init(data) {
        this.levelId = data.levelId || 1;
        this.levelData = LEVELS.find(l => l.id === this.levelId) || LEVELS[0];
    }

    create() {
        this.gameState = {
            gold: this.levelData.startGold,
            lives: this.levelData.startLives,
            energy: 100,
            wave: 0,
            totalWaves: this.levelData.waves.length,
            isPlaying: false,
            isPaused: false,
            enemies: [],
            towers: [],
            projectiles: [],
            selectedTower: null,
            waveInProgress: false
        };

        this.createBackground();
        this.createPath();
        this.createUI();
        this.createTowerPanel();
        this.createSkillPanel();
        this.createGrid();
        
        this.startWave();
    }

    createBackground() {
        const { width, height } = this.cameras.main;
        
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x151530, 0x151530, 1);
        bg.fillRect(0, 0, width, height);

        for (let i = 0; i < 80; i++) {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);
            const radius = Phaser.Math.Between(1, 2);
            const star = this.add.circle(x, y, radius, 0xffffff, Math.random() * 0.5 + 0.3);
            this.tweens.add({
                targets: star,
                alpha: { from: star.alpha, to: star.alpha * 0.3 },
                duration: Phaser.Math.Between(1000, 3000),
                yoyo: true,
                repeat: -1
            });
        }

        const gridGraphics = this.add.graphics();
        gridGraphics.lineStyle(1, 0x222244, 0.3);
        for (let x = 0; x < width; x += 80) {
            gridGraphics.moveTo(x, 0);
            gridGraphics.lineTo(x, height);
        }
        for (let y = 0; y < height; y += 80) {
            gridGraphics.moveTo(0, y);
            gridGraphics.lineTo(width, y);
        }
        gridGraphics.strokePath();
    }

    createPath() {
        const path = this.levelData.path;
        
        const pathGraphics = this.add.graphics();
        pathGraphics.lineStyle(40, 0x333355, 1);
        pathGraphics.beginPath();
        pathGraphics.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
            pathGraphics.lineTo(path[i].x, path[i].y);
        }
        pathGraphics.strokePath();

        pathGraphics.lineStyle(36, 0x444466, 1);
        pathGraphics.beginPath();
        pathGraphics.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
            pathGraphics.lineTo(path[i].x, path[i].y);
        }
        pathGraphics.strokePath();

        const startPoint = path[0];
        const startMarker = this.add.circle(startPoint.x, startPoint.y, 25, 0x44ff44, 0.8);
        this.tweens.add({
            targets: startMarker,
            scale: { from: 1, to: 1.2 },
            alpha: { from: 0.8, to: 0.4 },
            duration: 800,
            yoyo: true,
            repeat: -1
        });
        this.add.text(startPoint.x, startPoint.y, '起点', {
            fontSize: '14px',
            color: '#44ff44'
        }).setOrigin(0.5);

        const endPoint = path[path.length - 1];
        const endMarker = this.add.circle(endPoint.x, endPoint.y, 25, 0xff4444, 0.8);
        this.tweens.add({
            targets: endMarker,
            scale: { from: 1, to: 1.2 },
            alpha: { from: 0.8, to: 0.4 },
            duration: 800,
            yoyo: true,
            repeat: -1
        });
        this.add.text(endPoint.x, endPoint.y, '终点', {
            fontSize: '14px',
            color: '#ff4444'
        }).setOrigin(0.5);

        this.path = new Phaser.Curves.Path(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
            this.path.lineTo(path[i].x, path[i].y);
        }
    }

    createUI() {
        const topBar = this.add.graphics();
        topBar.fillStyle(0x000000, 0.6);
        topBar.fillRect(0, 0, 1280, 50);

        this.livesText = this.add.text(20, 15, `❤️ ${this.gameState.lives}`, {
            fontSize: '22px',
            color: '#ff6666'
        });

        this.goldText = this.add.text(120, 15, `💰 ${this.gameState.gold}`, {
            fontSize: '22px',
            color: '#ffcc00'
        });

        this.energyText = this.add.text(240, 15, `⚡ ${this.gameState.energy}`, {
            fontSize: '22px',
            color: '#66aaff'
        });

        this.waveText = this.add.text(400, 15, `波次: ${this.gameState.wave}/${this.gameState.totalWaves}`, {
            fontSize: '22px',
            color: '#88ff88'
        });

        this.pauseBtn = this.createUIButton(1200, 25, '⏸', () => this.togglePause());
    }

    createUIButton(x, y, text, callback) {
        const btn = this.add.container(x, y);
        const bg = this.add.graphics();
        bg.fillStyle(0x444466, 1);
        bg.fillCircle(0, 0, 20);
        const label = this.add.text(0, 0, text, { fontSize: '18px' }).setOrigin(0.5);
        btn.add([bg, label]);
        btn.setSize(40, 40);
        btn.setInteractive({ useHandCursor: true });
        btn.on('pointerdown', callback);
        return btn;
    }

    createTowerPanel() {
        const panel = this.add.container(0, 650);
        
        const bg = this.add.graphics();
        bg.fillStyle(0x000000, 0.7);
        bg.fillRect(0, 0, 1280, 70);
        
        panel.add(bg);

        const towerTypes = Object.values(TOWER_TYPES);
        const startX = 50;
        
        towerTypes.forEach((tower, index) => {
            const btn = this.createTowerButton(startX + index * 150, 35, tower, panel);
            panel.add(btn);
        });

        this.towerPanel = panel;
    }

    createTowerButton(x, y, tower, parent) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        bg.fillStyle(tower.color, 0.3);
        bg.fillRoundedRect(-60, -25, 120, 50, 8);
        bg.lineStyle(2, tower.color, 0.8);
        bg.strokeRoundedRect(-60, -25, 120, 50, 8);

        const name = this.add.text(0, -8, tower.name, {
            fontSize: '14px',
            fontFamily: 'Microsoft YaHei',
            color: '#ffffff'
        }).setOrigin(0.5);

        const cost = this.add.text(0, 10, `💰${tower.cost}`, {
            fontSize: '12px',
            color: '#ffcc00'
        }).setOrigin(0.5);

        container.add([bg, name, cost]);
        container.setSize(120, 50);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => {
            bg.clear();
            bg.fillStyle(tower.color, 0.5);
            bg.fillRoundedRect(-60, -25, 120, 50, 8);
            bg.lineStyle(2, tower.color, 1);
            bg.strokeRoundedRect(-60, -25, 120, 50, 8);
        });

        container.on('pointerout', () => {
            bg.clear();
            bg.fillStyle(tower.color, 0.3);
            bg.fillRoundedRect(-60, -25, 120, 50, 8);
            bg.lineStyle(2, tower.color, 0.8);
            bg.strokeRoundedRect(-60, -25, 120, 50, 8);
        });

        container.on('pointerdown', () => {
            this.selectTowerType(tower);
        });

        container.towerData = tower;
        return container;
    }

    createSkillPanel() {
        const panel = this.add.container(900, 600);
        
        const skills = [
            { id: 'missile', icon: '🚀', cost: 50, cooldown: 60, name: '导弹' },
            { id: 'freeze', icon: '❄️', cost: 40, cooldown: 45, name: '冰冻' },
            { id: 'heal', icon: '💚', cost: 60, cooldown: 90, name: '治疗' },
            { id: 'lightning', icon: '⚡', cost: 35, cooldown: 30, name: '闪电' }
        ];

        this.skills = skills;

        skills.forEach((skill, index) => {
            const btn = this.createSkillButton(index * 70, 0, skill, panel);
            panel.add(btn);
        });

        this.skillPanel = panel;
    }

    createSkillButton(x, y, skill, parent) {
        const container = this.add.container(x, y);
        
        const bg = this.add.graphics();
        bg.fillStyle(0x6644aa, 0.8);
        bg.fillCircle(0, 0, 28);
        bg.lineStyle(2, 0xaa88ff, 0.8);
        bg.strokeCircle(0, 0, 28);

        const icon = this.add.text(0, 0, skill.icon, { fontSize: '20px' }).setOrigin(0.5);
        const cost = this.add.text(0, 35, `${skill.cost}`, {
            fontSize: '12px',
            color: '#ffcc00'
        }).setOrigin(0.5);

        container.add([bg, icon, cost]);
        container.setSize(56, 56);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => {
            bg.clear();
            bg.fillStyle(0x8866cc, 1);
            bg.fillCircle(0, 0, 28);
            bg.lineStyle(2, 0xccaaff, 1);
            bg.strokeCircle(0, 0, 28);
        });

        container.on('pointerout', () => {
            if (this.gameState.energy >= skill.cost) {
                bg.clear();
                bg.fillStyle(0x6644aa, 0.8);
                bg.fillCircle(0, 0, 28);
                bg.lineStyle(2, 0xaa88ff, 0.8);
                bg.strokeCircle(0, 0, 28);
            }
        });

        container.on('pointerdown', () => {
            if (this.gameState.energy >= skill.cost) {
                this.useSkill(skill);
            }
        });

        container.skillData = skill;
        return container;
    }

    createGrid() {
        this.gridGraphics = this.add.graphics();
        this.gridGraphics.setDepth(10);
        
        this.input.on('pointermove', (pointer) => {
            if (this.selectedTowerType && !this.gameState.isPaused) {
                const x = Math.floor(pointer.x / 80) * 80 + 40;
                const y = Math.floor(pointer.y / 80) * 80 + 40;
                
                this.gridGraphics.clear();
                
                const canBuild = this.canBuildAt(x, y);
                this.gridGraphics.lineStyle(2, canBuild ? 0x00ff00 : 0xff0000, 0.5);
                this.gridGraphics.strokeRect(x - 35, y - 35, 70, 70);
                
                this.gridGraphics.lineStyle(1, canBuild ? 0x00ff00 : 0xff0000, 0.3);
                this.gridGraphics.strokeCircle(x, y, this.selectedTowerType.range);
            }
        });

        this.input.on('pointerdown', (pointer) => {
            if (this.selectedTowerType && !this.gameState.isPaused) {
                const x = Math.floor(pointer.x / 80) * 80 + 40;
                const y = Math.floor(pointer.y / 80) * 80 + 40;
                
                if (this.canBuildAt(x, y)) {
                    this.buildTower(x, y, this.selectedTowerType);
                }
            }
            
            this.input.on('pointerdown', (p) => {
                if (p.y < 50 || p.y > 650) return;
                const clickedTower = this.getTowerAt(p.x, p.y);
                if (clickedTower) {
                    this.showTowerInfo(clickedTower);
                }
            });
        });
    }

    canBuildAt(x, y) {
        if (y < 60 || y > 640) return false;
        
        const pathPoints = this.levelData.path;
        for (let i = 0; i < pathPoints.length - 1; i++) {
            const p1 = pathPoints[i];
            const p2 = pathPoints[i + 1];
            
            const minX = Math.min(p1.x, p2.x) - 30;
            const maxX = Math.max(p1.x, p2.x) + 30;
            const minY = Math.min(p1.y, p2.y) - 30;
            const maxY = Math.max(p1.y, p2.y) + 30;
            
            if (x > minX && x < maxX && y > minY && y < maxY) {
                return false;
            }
        }
        
        for (const tower of this.gameState.towers) {
            if (tower.x === x && tower.y === y) {
                return false;
            }
        }
        
        return true;
    }

    selectTowerType(tower) {
        this.selectedTowerType = tower;
    }

    buildTower(x, y, towerType) {
        if (this.gameState.gold < towerType.cost) return;

        this.gameState.gold -= towerType.cost;
        this.updateUI();

        const tower = this.add.container(x, y);
        
        const base = this.add.graphics();
        base.fillStyle(towerType.color, 0.8);
        base.fillCircle(0, 0, 28);
        base.lineStyle(3, 0xffffff, 0.5);
        base.strokeCircle(0, 0, 28);

        const turret = this.add.graphics();
        turret.fillStyle(0xffffff, 0.9);
        turret.fillCircle(0, 0, 12);

        const icon = this.add.text(0, 0, this.getTowerIcon(towerType.id), {
            fontSize: '16px'
        }).setOrigin(0.5);

        tower.add([base, turret, icon]);
        tower.setDepth(20);

        tower.towerData = {
            type: towerType,
            level: 1,
            damage: towerType.damage,
            range: towerType.range,
            fireRate: towerType.fireRate,
            lastFire: 0,
            target: null
        };

        this.gameState.towers.push(tower);
        
        this.showBuildEffect(x, y, towerType.color);
    }

    getTowerIcon(type) {
        const icons = {
            laser: '⚡',
            cannon: '💣',
            frost: '❄️',
            thunder: '🌩️',
            fire: '🔥'
        };
        return icons[type] || '🗼';
    }

    showBuildEffect(x, y, color) {
        const effect = this.add.graphics();
        effect.setDepth(100);
        
        this.tweens.add({
            targets: effect,
            scale: { from: 0.5, to: 2 },
            alpha: { from: 0.8, to: 0 },
            duration: 400,
            onUpdate: () => {
                effect.clear();
                effect.lineStyle(3, color, this.tweens.getProgress());
                effect.strokeCircle(x, y, 30 * (1 + this.tweens.getProgress()));
            },
            onComplete: () => effect.destroy()
        });
    }

    getTowerAt(x, y) {
        for (const tower of this.gameState.towers) {
            const dist = Phaser.Math.Distance.Between(x, y, tower.x, tower.y);
            if (dist < 30) return tower;
        }
        return null;
    }

    showTowerInfo(tower) {
        const data = tower.towerData;
        const upgradeCost = Math.floor(data.type.cost * data.level * 0.8);
        
        const panel = this.add.container(tower.x, tower.y - 60);
        panel.setDepth(100);

        const bg = this.add.graphics();
        bg.fillStyle(0x000000, 0.9);
        bg.fillRoundedRect(-60, -30, 120, 60, 10);
        bg.lineStyle(2, data.type.color, 1);
        bg.strokeRoundedRect(-60, -30, 120, 60, 10);

        const info = this.add.text(0, -15, `Lv.${data.level} ${data.type.name}`, {
            fontSize: '12px',
            color: '#ffffff'
        }).setOrigin(0.5);

        const stats = this.add.text(0, 5, `伤害: ${Math.floor(data.damage)} 射程: ${Math.floor(data.range)}`, {
            fontSize: '10px',
            color: '#aaaaaa'
        }).setOrigin(0.5);

        panel.add([bg, info, stats]);

        const closeBtn = this.add.graphics();
        closeBtn.fillStyle(0xff4444, 0.8);
        closeBtn.fillCircle(50, -15, 10);
        const closeIcon = this.add.text(50, -15, '×', { fontSize: '14px', color: '#fff' }).setOrigin(0.5);
        
        const upgradeBtn = this.add.graphics();
        upgradeBtn.fillStyle(data.level < 3 && this.gameState.gold >= upgradeCost ? 0x44aa44 : 0x444444, 1);
        upgradeBtn.fillRoundedRect(-50, 20, 100, 25, 5);
        const upgradeText = this.add.text(0, 32, data.level < 3 ? `升级 💰${upgradeCost}` : '满级', {
            fontSize: '12px',
            color: '#fff'
        }).setOrigin(0.5);

        panel.add([closeBtn, closeIcon, upgradeBtn, upgradeText]);

        closeBtn.setInteractive({ useHandCursor: true });
        upgradeBtn.setInteractive({ useHandCursor: true });

        closeBtn.on('pointerdown', () => panel.destroy());
        
        upgradeBtn.on('pointerdown', () => {
            if (data.level < 3 && this.gameState.gold >= upgradeCost) {
                this.upgradeTower(tower);
                panel.destroy();
            }
        });

        this.time.delayedCall(5000, () => {
            if (panel.active) panel.destroy();
        });
    }

    upgradeTower(tower) {
        const data = tower.towerData;
        const upgradeCost = Math.floor(data.type.cost * data.level * 0.8);
        
        this.gameState.gold -= upgradeCost;
        data.level++;
        
        const upgradeInfo = TOWER_UPGRADE[data.level - 1];
        data.damage = data.type.damage * (1 + (data.level - 1) * 0.5);
        data.range = data.type.range * (1 + (data.level - 1) * 0.1);
        
        this.updateUI();
        
        const effect = this.add.graphics();
        effect.setDepth(100);
        
        this.tweens.add({
            targets: tower,
            scale: { from: 1, to: 1.3, to: 1 },
            duration: 300,
            onComplete: () => effect.destroy()
        });
    }

    startWave() {
        if (this.gameState.wave >= this.gameState.totalWaves) {
            this.showVictory();
            return;
        }

        this.gameState.wave++;
        this.gameState.waveInProgress = true;
        this.updateUI();

        const waveData = this.levelData.waves[this.gameState.wave - 1];
        let totalEnemies = waveData.reduce((sum, e) => sum + e.count, 0);
        
        this.spawnWave(waveData, 0, () => {
            this.gameState.waveInProgress = false;
            
            if (this.gameState.wave >= this.gameState.totalWaves) {
                this.time.delayedCall(1000, () => this.checkWinCondition());
            }
        });
    }

    spawnWave(waveData, waveIndex, onComplete) {
        if (waveIndex >= waveData.length) {
            onComplete();
            return;
        }

        const wave = waveData[waveIndex];
        const enemyType = ENEMY_TYPES[wave.type];
        
        for (let i = 0; i < wave.count; i++) {
            this.time.delayedCall(i * wave.interval, () => {
                this.spawnEnemy(wave.type);
                
                if (i === wave.count - 1 && waveIndex === waveData.length - 1) {
                    this.time.delayedCall(wave.interval, onComplete);
                }
            });
        }

        if (waveIndex < waveData.length - 1) {
            this.time.delayedCall(wave.count * wave.interval + 500, () => {
                this.spawnWave(waveData, waveIndex + 1, onComplete);
            });
        }
    }

    spawnEnemy(type) {
        const enemyType = ENEMY_TYPES[type];
        const waveMultiplier = 1 + (this.gameState.wave - 1) * 0.1;
        
        const enemy = this.add.container(this.levelData.path[0].x, this.levelData.path[0].y);
        
        const body = this.add.graphics();
        body.fillStyle(enemyType.color, 1);
        body.fillCircle(0, 0, 15 * enemyType.scale);
        body.lineStyle(2, 0xffffff, 0.5);
        body.strokeCircle(0, 0, 15 * enemyType.scale);

        const healthBar = this.add.graphics();
        
        enemy.add([body, healthBar]);
        enemy.setDepth(30);
        enemy.setScale(0);
        
        this.tweens.add({
            targets: enemy,
            scale: 1,
            duration: 200,
            ease: 'Back.easeOut'
        });

        enemy.enemyData = {
            type: type,
            health: enemyType.health * waveMultiplier,
            maxHealth: enemyType.health * waveMultiplier,
            speed: enemyType.speed,
            baseSpeed: enemyType.speed,
            armor: enemyType.armor,
            reward: enemyType.reward,
            pathProgress: 0,
            slowed: false,
            slowTimer: 0,
            burnDamage: 0,
            burnTimer: 0,
            immune: false,
            immuneTimer: 0
        };

        enemy.healthBar = healthBar;
        this.gameState.enemies.push(enemy);
    }

    update(time, delta) {
        if (this.gameState.isPaused) return;

        this.updateEnemies(delta);
        this.updateTowers(time);
        this.updateProjectiles(delta);
        this.updateUI();
        this.checkWinCondition();
    }

    updateEnemies(delta) {
        const toRemove = [];
        
        for (const enemy of this.gameState.enemies) {
            const data = enemy.enemyData;
            
            if (data.slowed) {
                data.slowTimer -= delta;
                if (data.slowTimer <= 0) {
                    data.slowed = false;
                    data.speed = data.baseSpeed;
                }
            }
            
            if (data.burnDamage > 0) {
                data.burnTimer -= delta;
                if (data.burnTimer <= 0) {
                    this.damageEnemy(enemy, data.burnDamage);
                    data.burnTimer = 1000;
                }
            }
            
            if (data.type === 'boss') {
                data.immuneTimer -= delta;
                if (data.immuneTimer <= 0) {
                    data.immune = false;
                    data.immuneTimer = 3000;
                }
            }

            data.pathProgress += (data.speed * delta) / 1000;
            
            const position = this.path.getPoint(Math.min(data.pathProgress / this.path.getLength(), 1));
            enemy.x = position.x;
            enemy.y = position.y;
            
            this.drawHealthBar(enemy);
            
            if (data.pathProgress >= this.path.getLength()) {
                toRemove.push(enemy);
                this.loseLife();
            }
        }

        toRemove.forEach(enemy => this.removeEnemy(enemy));
    }

    drawHealthBar(enemy) {
        const data = enemy.enemyData;
        const healthPercent = data.health / data.maxHealth;
        
        enemy.healthBar.clear();
        enemy.healthBar.fillStyle(0x000000, 0.8);
        enemy.healthBar.fillRect(-18, -25, 36, 6);
        
        const healthColor = healthPercent > 0.5 ? 0x44ff44 : healthPercent > 0.25 ? 0xffaa00 : 0xff4444;
        enemy.healthBar.fillStyle(healthColor, 1);
        enemy.healthBar.fillRect(-17, -24, 34 * healthPercent, 4);
    }

    updateTowers(time) {
        for (const tower of this.gameState.towers) {
            const data = tower.towerData;
            
            if (time - data.lastFire > data.fireRate) {
                const target = this.findTarget(tower);
                if (target) {
                    this.fireTower(tower, target, time);
                    data.lastFire = time;
                }
            }
        }
    }

    findTarget(tower) {
        const data = tower.towerData;
        let bestTarget = null;
        let bestProgress = -1;
        
        for (const enemy of this.gameState.enemies) {
            const dist = Phaser.Math.Distance.Between(tower.x, tower.y, enemy.x, enemy.y);
            if (dist <= data.range) {
                const progress = enemy.enemyData.pathProgress;
                if (progress > bestProgress) {
                    bestProgress = progress;
                    bestTarget = enemy;
                }
            }
        }
        
        return bestTarget;
    }

    fireTower(tower, target, time) {
        const data = tower.towerData;
        
        const projectile = this.add.container(tower.x, tower.y);
        projectile.setDepth(25);
        
        const gfx = this.add.graphics();
        
        switch (data.type.id) {
            case 'laser':
                gfx.lineStyle(3, data.type.color, 1);
                gfx.beginPath();
                gfx.moveTo(0, 0);
                gfx.lineTo(target.x - tower.x, target.y - tower.y);
                gfx.strokePath();
                break;
            case 'cannon':
                gfx.fillStyle(data.type.color, 1);
                gfx.fillCircle(0, 0, 6);
                break;
            case 'frost':
                gfx.lineStyle(2, data.type.color, 1);
                gfx.strokeCircle(0, 0, 8);
                break;
            case 'thunder':
                gfx.fillStyle(data.type.color, 1);
                gfx.fillStar(0, 0, 5, 8, 4);
                break;
            case 'fire':
                gfx.fillStyle(data.type.color, 1);
                gfx.fillCircle(0, 0, 5);
                break;
        }
        
        projectile.add(gfx);
        
        const startX = tower.x;
        const startY = tower.y;
        
        if (data.type.id === 'laser') {
            this.tweens.add({
                targets: projectile,
                alpha: { from: 1, to: 0 },
                duration: 150,
                onComplete: () => projectile.destroy()
            });
        } else if (data.type.projectileType === 'cannon' || data.type.id === 'fire') {
            this.tweens.add({
                targets: projectile,
                x: target.x,
                y: target.y,
                duration: 200,
                ease: 'Linear',
                onComplete: () => {
                    this.damageEnemy(target, data.damage);
                    
                    if (data.type.splash) {
                        this.showExplosion(target.x, target.y, data.type.splash, data.type.color);
                        for (const enemy of this.gameState.enemies) {
                            const dist = Phaser.Math.Distance.Between(target.x, target.y, enemy.x, enemy.y);
                            if (dist < data.type.splash && enemy !== target) {
                                this.damageEnemy(enemy, data.damage * 0.5);
                            }
                        }
                    }
                    
                    if (data.type.burnDamage) {
                        target.enemyData.burnDamage = (target.enemyData.burnDamage || 0) + data.type.burnDamage;
                        target.enemyData.burnTimer = 0;
                    }
                    
                    projectile.destroy();
                }
            });
        } else if (data.type.id === 'thunder') {
            this.tweens.add({
                targets: projectile,
                alpha: { from: 1, to: 0 },
                duration: 300,
                onComplete: () => {
                    this.chainLightning(target, data.damage, data.type.chainCount, [target]);
                    projectile.destroy();
                }
            });
        } else if (data.type.id === 'frost') {
            this.tweens.add({
                targets: projectile,
                alpha: { from: 1, to: 0 },
                duration: 200,
                onComplete: () => {
                    this.damageEnemy(target, data.damage);
                    if (data.type.slowEffect) {
                        target.enemyData.slowed = true;
                        target.enemyData.speed = target.enemyData.baseSpeed * data.type.slowEffect;
                        target.enemyData.slowTimer = 2000;
                    }
                    projectile.destroy();
                }
            });
        }
        
        const turret = tower.list[1];
        const angle = Phaser.Math.Angle.Between(tower.x, tower.y, target.x, target.y);
        turret.rotation = angle;
    }

    chainLightning(target, damage, chainCount, hitEnemies) {
        if (chainCount <= 0) return;
        
        this.damageEnemy(target, damage);
        
        const line = this.add.graphics();
        line.setDepth(50);
        
        let prevPoint = { x: target.x, y: target.y };
        
        let nearestEnemy = null;
        let nearestDist = 200;
        
        for (const enemy of this.gameState.enemies) {
            if (hitEnemies.includes(enemy)) continue;
            const dist = Phaser.Math.Distance.Between(target.x, target.y, enemy.x, enemy.y);
            if (dist < nearestDist) {
                nearestDist = dist;
                nearestEnemy = enemy;
            }
        }
        
        if (nearestEnemy) {
            hitEnemies.push(nearestEnemy);
            
            this.time.delayedCall(100, () => {
                line.clear();
                line.lineStyle(2, 0xffff00, 1);
                line.beginPath();
                line.moveTo(prevPoint.x, prevPoint.y);
                
                const midX = (prevPoint.x + nearestEnemy.x) / 2 + Phaser.Math.Between(-20, 20);
                const midY = (prevPoint.y + nearestEnemy.y) / 2 + Phaser.Math.Between(-20, 20);
                line.lineTo(midX, midY);
                line.lineTo(nearestEnemy.x, nearestEnemy.y);
                line.strokePath();
                
                this.tweens.add({
                    targets: line,
                    alpha: 0,
                    duration: 300,
                    onComplete: () => line.destroy()
                });
                
                this.chainLightning(nearestEnemy, damage * 0.7, chainCount - 1, hitEnemies);
            });
        }
    }

    showExplosion(x, y, radius, color) {
        const explosion = this.add.graphics();
        explosion.setDepth(40);
        
        this.tweens.add({
            targets: explosion,
            scale: { from: 0.5, to: radius / 30 },
            alpha: { from: 1, to: 0 },
            duration: 300,
            onUpdate: () => {
                explosion.clear();
                explosion.fillStyle(color, 1 - this.tweens.getProgress());
                explosion.fillCircle(x, y, 30 * (0.5 + this.tweens.getProgress() * 0.5));
            },
            onComplete: () => explosion.destroy()
        });
    }

    damageEnemy(enemy, damage) {
        const data = enemy.enemyData;
        
        if (data.immune) return;
        
        const actualDamage = Math.max(1, damage - data.armor);
        data.health -= actualDamage;
        
        if (data.health <= 0) {
            this.killEnemy(enemy);
        }
    }

    killEnemy(enemy) {
        const data = enemy.enemyData;
        
        this.gameState.gold += data.reward;
        this.gameState.energy = Math.min(100, this.gameState.energy + 5);
        
        const effect = this.add.graphics();
        effect.fillStyle(data.type === 'boss' ? 0xff0000 : 0xffaa00, 1);
        effect.fillCircle(enemy.x, enemy.y, 20);
        effect.setDepth(50);
        
        this.tweens.add({
            targets: effect,
            scale: { from: 1, to: 2 },
            alpha: { from: 1, to: 0 },
            duration: 300,
            onComplete: () => effect.destroy()
        });
        
        this.removeEnemy(enemy);
    }

    removeEnemy(enemy) {
        const index = this.gameState.enemies.indexOf(enemy);
        if (index > -1) {
            this.gameState.enemies.splice(index, 1);
            enemy.destroy();
        }
    }

    updateProjectiles(delta) {
        
    }

    updateUI() {
        this.livesText.setText(`❤️ ${this.gameState.lives}`);
        this.goldText.setText(`💰 ${this.gameState.gold}`);
        this.energyText.setText(`⚡ ${this.gameState.energy}`);
        this.waveText.setText(`波次: ${this.gameState.wave}/${this.gameState.totalWaves}`);
    }

    useSkill(skill) {
        this.gameState.energy -= skill.cost;
        this.updateUI();
        
        switch (skill.id) {
            case 'missile':
                this.useMissileSkill();
                break;
            case 'freeze':
                this.useFreezeSkill();
                break;
            case 'heal':
                this.useHealSkill();
                break;
            case 'lightning':
                this.useLightningSkill();
                break;
        }
    }

    useMissileSkill() {
        for (let i = 0; i < 5; i++) {
            this.time.delayedCall(i * 200, () => {
                const target = this.gameState.enemies[Phaser.Math.Between(0, this.gameState.enemies.length - 1)];
                if (target) {
                    const missile = this.add.text(target.x, target.y - 50, '🚀', {
                        fontSize: '24px'
                    }).setOrigin(0.5);
                    
                    this.tweens.add({
                        targets: missile,
                        y: target.y,
                        x: target.x,
                        duration: 300,
                        onComplete: () => {
                            this.damageEnemy(target, 200);
                            this.showExplosion(target.x, target.y, 60, 0xff4400);
                            missile.destroy();
                        }
                    });
                }
            });
        }
    }

    useFreezeSkill() {
        for (const enemy of this.gameState.enemies) {
            enemy.enemyData.slowed = true;
            enemy.enemyData.speed = enemy.enemyData.baseSpeed * 0.1;
            enemy.enemyData.slowTimer = 3000;
            
            const frost = this.add.graphics();
            frost.fillStyle(0x88ccff, 0.7);
            frost.fillCircle(enemy.x, enemy.y, 25);
            frost.setDepth(60);
            
            this.tweens.add({
                targets: frost,
                alpha: 0,
                scale: 2,
                duration: 1000,
                onComplete: () => frost.destroy()
            });
        }
    }

    useHealSkill() {
        this.gameState.lives = Math.min(20, this.gameState.lives + 20);
        this.updateUI();
        
        const heal = this.add.text(640, 360, '+20', {
            fontSize: '48px',
            color: '#44ff44',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        this.tweens.add({
            targets: heal,
            y: 200,
            alpha: 0,
            duration: 1500,
            onComplete: () => heal.destroy()
        });
    }

    useLightningSkill() {
        const pathPoints = this.levelData.path;
        const midPoint = pathPoints[Math.floor(pathPoints.length / 2)];
        
        const lightning = this.add.graphics();
        lightning.setDepth(60);
        
        lightning.lineStyle(4, 0xffff00, 1);
        lightning.beginPath();
        
        for (let i = 0; i < this.gameState.enemies.length; i++) {
            const enemy = this.gameState.enemies[i];
            const dist = Phaser.Math.Distance.Between(midPoint.x, midPoint.y, enemy.x, enemy.y);
            if (dist < 400) {
                this.damageEnemy(enemy, 100);
                
                lightning.moveTo(enemy.x, enemy.y - 30);
                lightning.lineTo(enemy.x, enemy.y + 30);
            }
        }
        
        lightning.strokePath();
        
        this.tweens.add({
            targets: lightning,
            alpha: 0,
            duration: 500,
            onComplete: () => lightning.destroy()
        });
    }

    loseLife() {
        this.gameState.lives--;
        
        const screen = this.add.rectangle(640, 360, 1280, 720, 0xff0000, 0.3);
        this.tweens.add({
            targets: screen,
            alpha: 0,
            duration: 200,
            onComplete: () => screen.destroy()
        });
        
        if (this.gameState.lives <= 0) {
            this.gameOver();
        }
    }

    checkWinCondition() {
        if (this.gameState.waveInProgress) return;
        if (this.gameState.wave >= this.gameState.totalWaves && this.gameState.enemies.length === 0) {
            this.showVictory();
        }
    }

    gameOver() {
        this.gameState.isPaused = true;
        
        const overlay = this.add.rectangle(640, 360, 1280, 720, 0x000000, 0.8);
        
        const panel = this.add.graphics();
        panel.fillStyle(0x220000, 0.95);
        panel.fillRoundedRect(390, 260, 500, 200, 20);
        
        const title = this.add.text(640, 320, '游戏失败', {
            fontSize: '48px',
            color: '#ff4444',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        const btn = this.add.container(640, 400);
        const btnBg = this.add.graphics();
        btnBg.fillStyle(0x4488ff, 1);
        btnBg.fillRoundedRect(-80, -25, 160, 50, 10);
        const btnText = this.add.text(0, 0, '重新开始', {
            fontSize: '20px',
            color: '#ffffff'
        }).setOrigin(0.5);
        btn.add([btnBg, btnText]);
        btn.setInteractive({ useHandCursor: true });
        
        btn.on('pointerdown', () => {
            this.scene.restart({ levelId: this.levelId });
        });
    }

    showVictory() {
        this.gameState.isPaused = true;
        
        const overlay = this.add.rectangle(640, 360, 1280, 720, 0x000000, 0.8);
        
        const panel = this.add.graphics();
        panel.fillStyle(0x002222, 0.95);
        panel.fillRoundedRect(390, 220, 500, 280, 20);
        
        const title = this.add.text(640, 280, '🎉 胜利!', {
            fontSize: '48px',
            color: '#44ff44',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        const stars = Math.min(3, Math.floor(this.gameState.lives / 5) + 1);
        let starText = '';
        for (let i = 0; i < 3; i++) {
            starText += i < stars ? '⭐' : '☆';
        }
        
        const starDisplay = this.add.text(640, 350, starText, {
            fontSize: '36px'
        }).setOrigin(0.5);
        
        const reward = this.add.text(640, 410, `奖励: 💰${stars * 100}`, {
            fontSize: '24px',
            color: '#ffcc00'
        }).setOrigin(0.5);
        
        const btn = this.add.container(640, 480);
        const btnBg = this.add.graphics();
        btnBg.fillStyle(0x4488ff, 1);
        btnBg.fillRoundedRect(-80, -25, 160, 50, 10);
        const btnText = this.add.text(0, 0, '返回菜单', {
            fontSize: '20px',
            color: '#ffffff'
        }).setOrigin(0.5);
        btn.add([btnBg, btnText]);
        btn.setInteractive({ useHandCursor: true });
        
        btn.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }

    togglePause() {
        this.gameState.isPaused = !this.gameState.isPaused;
        
        if (this.gameState.isPaused) {
            const overlay = this.add.rectangle(640, 360, 1280, 720, 0x000000, 0.5);
            overlay.setDepth(100);
            overlay.setInteractive();
            
            const panel = this.add.graphics();
            panel.fillStyle(0x1a1a3a, 0.95);
            panel.fillRoundedRect(440, 260, 400, 200, 20);
            panel.setDepth(101);
            
            const pauseText = this.add.text(640, 320, '游戏暂停', {
                fontSize: '36px',
                color: '#ffffff'
            }).setDepth(101).setOrigin(0.5);
            
            const resumeBtn = this.add.graphics();
            resumeBtn.fillStyle(0x44aa44, 1);
            resumeBtn.fillRoundedRect(540, 360, 200, 50, 10);
            resumeBtn.setDepth(101);
            
            const resumeText = this.add.text(640, 385, '继续游戏', {
                fontSize: '20px',
                color: '#ffffff'
            }).setDepth(101).setOrigin(0.5);
            
            resumeBtn.setInteractive({ useHandCursor: true });
            resumeBtn.on('pointerdown', () => {
                this.togglePause();
            });
            
            this.pauseOverlay = { overlay, panel, pauseText, resumeBtn, resumeText };
        } else if (this.pauseOverlay) {
            this.pauseOverlay.overlay.destroy();
            this.pauseOverlay.panel.destroy();
            this.pauseOverlay.pauseText.destroy();
            this.pauseOverlay.resumeBtn.destroy();
            this.pauseOverlay.resumeText.destroy();
            this.pauseOverlay = null;
        }
    }
}
