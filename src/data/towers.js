export const TOWER_TYPES = {
    LASER: {
        id: 'laser',
        name: '激光塔',
        description: '高攻速低伤害',
        cost: 50,
        damage: 15,
        range: 150,
        fireRate: 500,
        color: 0x00ffff,
        projectileType: 'laser',
        special: ''
    },
    CANNON: {
        id: 'cannon',
        name: '炮台塔',
        description: '范围伤害',
        cost: 80,
        damage: 30,
        range: 120,
        fireRate: 1000,
        color: 0xff6600,
        projectileType: 'cannon',
        splash: 60,
        special: ''
    },
    FROST: {
        id: 'frost',
        name: '冰霜塔',
        description: '减速敌人50%',
        cost: 100,
        damage: 8,
        range: 140,
        fireRate: 800,
        color: 0x88ccff,
        projectileType: 'frost',
        slowEffect: 0.5,
        special: '减速'
    },
    THUNDER: {
        id: 'thunder',
        name: '雷电塔',
        description: '连锁闪电',
        cost: 120,
        damage: 25,
        range: 160,
        fireRate: 1200,
        color: 0xffff00,
        projectileType: 'thunder',
        chainCount: 3,
        special: '连锁'
    },
    FIRE: {
        id: 'fire',
        name: '火焰塔',
        description: '灼烧叠加',
        cost: 150,
        damage: 10,
        range: 130,
        fireRate: 600,
        color: 0xff4400,
        projectileType: 'fire',
        burnDamage: 5,
        burnDuration: 3000,
        special: '灼烧'
    }
};

export const TOWER_UPGRADE = {
    1: { damageMult: 1.5, rangeMult: 1.1 },
    2: { damageMult: 2.0, rangeMult: 1.2 }
};
