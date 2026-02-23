export const LEVELS = [
    {
        id: 1,
        chapter: 1,
        name: '第一章-序章',
        difficulty: 1,
        path: [
            {x: 0, y: 360},
            {x: 200, y: 360},
            {x: 200, y: 200},
            {x: 500, y: 200},
            {x: 500, y: 520},
            {x: 800, y: 520},
            {x: 800, y: 300},
            {x: 1100, y: 300},
            {x: 1100, y: 360},
            {x: 1280, y: 360}
        ],
        waves: [
            [{type: 'normal', count: 5, interval: 2000}],
            [{type: 'normal', count: 8, interval: 1500}],
            [{type: 'normal', count: 6, interval: 1500}, {type: 'elite', count: 1, interval: 1500}],
            [{type: 'fast', count: 5, interval: 1000}, {type: 'normal', count: 5, interval: 1000}],
            [{type: 'elite', count: 2, interval: 1500}, {type: 'normal', count: 10, interval: 1000}],
            [{type: 'fast', count: 8, interval: 800}, {type: 'elite', count: 2, interval: 1200}],
            [{type: 'flying', count: 5, interval: 1500}, {type: 'normal', count: 8, interval: 1200}],
            [{type: 'normal', count: 15, interval: 800}, {type: 'elite', count: 3, interval: 1000}],
            [{type: 'fast', count: 10, interval: 600}, {type: 'flying', count: 8, interval: 1000}],
            [{type: 'boss', count: 1, interval: 0}]
        ],
        startGold: 200,
        startLives: 20,
        background: 'space'
    },
    {
        id: 2,
        chapter: 1,
        name: '星际航站',
        difficulty: 1,
        path: [
            {x: 0, y: 200},
            {x: 150, y: 200},
            {x: 150, y: 500},
            {x: 400, y: 500},
            {x: 400, y: 150},
            {x: 700, y: 150},
            {x: 700, y: 570},
            {x: 1000, y: 570},
            {x: 1000, y: 350},
            {x: 1280, y: 350}
        ],
        waves: [
            [{type: 'normal', count: 8, interval: 1800}],
            [{type: 'normal', count: 10, interval: 1400}],
            [{type: 'elite', count: 2, interval: 1500}, {type: 'normal', count: 5, interval: 1500}],
            [{type: 'fast', count: 8, interval: 900}, {type: 'normal', count: 8, interval: 1200}],
            [{type: 'flying', count: 6, interval: 1200}, {type: 'elite', count: 2, interval: 1500}],
            [{type: 'normal', count: 20, interval: 700}],
            [{type: 'fast', count: 12, interval: 600}, {type: 'flying', count: 8, interval: 1000}],
            [{type: 'elite', count: 5, interval: 1200}, {type: 'normal', count: 10, interval: 1000}],
            [{type: 'flying', count: 15, interval: 800}, {type: 'fast', count: 10, interval: 600}],
            [{type: 'boss', count: 1, interval: 0}, {type: 'elite', count: 3, interval: 2000}]
        ],
        startGold: 250,
        startLives: 20,
        background: 'space'
    },
    {
        id: 3,
        chapter: 1,
        name: '陨石带',
        difficulty: 2,
        path: [
            {x: 0, y: 500},
            {x: 200, y: 500},
            {x: 200, y: 200},
            {x: 500, y: 200},
            {x: 500, y: 400},
            {x: 800, y: 400},
            {x: 800, y: 150},
            {x: 1100, y: 150},
            {x: 1100, y: 500},
            {x: 1280, y: 500}
        ],
        waves: [
            [{type: 'normal', count: 10, interval: 1500}],
            [{type: 'fast', count: 8, interval: 1000}, {type: 'normal', count: 5, interval: 1500}],
            [{type: 'elite', count: 3, interval: 1200}, {type: 'normal', count: 8, interval: 1200}],
            [{type: 'flying', count: 10, interval: 1000}],
            [{type: 'fast', count: 12, interval: 800}, {type: 'elite', count: 3, interval: 1000}],
            [{type: 'normal', count: 25, interval: 600}],
            [{type: 'flying', count: 15, interval: 800}, {type: 'fast', count: 10, interval: 600}],
            [{type: 'elite', count: 6, interval: 1000}, {type: 'flying', count: 8, interval: 1000}],
            [{type: 'armored', count: 5, interval: 1500}, {type: 'fast', count: 15, interval: 500}],
            [{type: 'boss', count: 1, interval: 0}, {type: 'elite', count: 5, interval: 1500}]
        ],
        startGold: 280,
        startLives: 18,
        background: 'asteroid'
    },
    {
        id: 4,
        chapter: 1,
        name: '黑洞边缘',
        difficulty: 2,
        path: [
            {x: 0, y: 360},
            {x: 300, y: 360},
            {x: 300, y: 150},
            {x: 600, y: 150},
            {x: 600, y: 550},
            {x: 900, y: 550},
            {x: 900, y: 250},
            {x: 1200, y: 250},
            {x: 1200, y: 360},
            {x: 1280, y: 360}
        ],
        waves: [
            [{type: 'normal', count: 12, interval: 1400}],
            [{type: 'fast', count: 10, interval: 800}, {type: 'normal', count: 8, interval: 1200}],
            [{type: 'elite', count: 4, interval: 1200}, {type: 'flying', count: 5, interval: 1200}],
            [{type: 'armored', count: 5, interval: 1500}],
            [{type: 'flying', count: 12, interval: 800}, {type: 'fast', count: 8, interval: 800}],
            [{type: 'normal', count: 30, interval: 500}],
            [{type: 'elite', count: 8, interval: 1000}, {type: 'armored', count: 3, interval: 1500}],
            [{type: 'flying', count: 20, interval: 600}, {type: 'fast', count: 15, interval: 500}],
            [{type: 'boss', count: 1, interval: 0}, {type: 'flying', count: 10, interval: 800}],
            [{type: 'boss', count: 2, interval: 3000}]
        ],
        startGold: 300,
        startLives: 15,
        background: 'blackhole'
    },
    {
        id: 5,
        chapter: 1,
        name: '最终防线',
        difficulty: 3,
        path: [
            {x: 0, y: 200},
            {x: 100, y: 200},
            {x: 100, y: 600},
            {x: 350, y: 600},
            {x: 350, y: 100},
            {x: 650, y: 100},
            {x: 650, y: 600},
            {x: 950, y: 600},
            {x: 950, y: 300},
            {x: 1280, y: 300}
        ],
        waves: [
            [{type: 'normal', count: 15, interval: 1200}],
            [{type: 'fast', count: 15, interval: 700}, {type: 'normal', count: 10, interval: 1000}],
            [{type: 'elite', count: 5, interval: 1000}, {type: 'flying', count: 8, interval: 1000}],
            [{type: 'armored', count: 8, interval: 1200}, {type: 'fast', count: 10, interval: 600}],
            [{type: 'flying', count: 15, interval: 700}, {type: 'elite', count: 5, interval: 1000}],
            [{type: 'normal', count: 40, interval: 400}],
            [{type: 'boss', count: 1, interval: 0}, {type: 'armored', count: 8, interval: 1200}],
            [{type: 'flying', count: 25, interval: 500}, {type: 'fast', count: 20, interval: 400}],
            [{type: 'elite', count: 10, interval: 800}, {type: 'armored', count: 10, interval: 1000}],
            [{type: 'boss', count: 3, interval: 2000}]
        ],
        startGold: 350,
        startLives: 15,
        background: 'space'
    },
    {
        id: 6,
        chapter: 2,
        name: '第二章-觉醒',
        difficulty: 3,
        path: [
            {x: 0, y: 360},
            {x: 250, y: 360},
            {x: 250, y: 150},
            {x: 550, y: 150},
            {x: 550, y: 570},
            {x: 850, y: 570},
            {x: 850, y: 200},
            {x: 1100, y: 200},
            {x: 1100, y: 400},
            {x: 1280, y: 400}
        ],
        waves: [
            [{type: 'normal', count: 15, interval: 1200}],
            [{type: 'fast', count: 15, interval: 600}, {type: 'normal', count: 10, interval: 1000}],
            [{type: 'healer', count: 3, interval: 2000}, {type: 'normal', count: 12, interval: 1000}],
            [{type: 'armored', count: 10, interval: 1000}, {type: 'fast', count: 12, interval: 600}],
            [{type: 'flying', count: 15, interval: 600}, {type: 'elite', count: 5, interval: 1000}],
            [{type: 'normal', count: 45, interval: 350}],
            [{type: 'boss', count: 1, interval: 0}, {type: 'healer', count: 5, interval: 1500}],
            [{type: 'flying', count: 25, interval: 400}, {type: 'armored', count: 10, interval: 800}],
            [{type: 'elite', count: 12, interval: 700}, {type: 'healer', count: 8, interval: 1200}],
            [{type: 'boss', count: 2, interval: 2000}, {type: 'armored', count: 15, interval: 1000}]
        ],
        startGold: 350,
        startLives: 18,
        background: 'nebula'
    },
    {
        id: 7,
        chapter: 2,
        name: '暗影之地',
        difficulty: 4,
        path: [
            {x: 0, y: 500},
            {x: 150, y: 500},
            {x: 150, y: 200},
            {x: 400, y: 200},
            {x: 400, y: 450},
            {x: 700, y: 450},
            {x: 700, y: 150},
            {x: 950, y: 150},
            {x: 950, y: 500},
            {x: 1280, y: 500}
        ],
        waves: [
            [{type: 'normal', count: 18, interval: 1100}],
            [{type: 'shadow', count: 5, interval: 1500}, {type: 'normal', count: 10, interval: 1000}],
            [{type: 'healer', count: 5, interval: 1500}, {type: 'elite', count: 8, interval: 1000}],
            [{type: 'armored', count: 12, interval: 900}, {type: 'fast', count: 15, interval: 500}],
            [{type: 'flying', count: 20, interval: 500}, {type: 'shadow', count: 8, interval: 1000}],
            [{type: 'normal', count: 50, interval: 300}],
            [{type: 'boss', count: 2, interval: 2000}, {type: 'healer', count: 6, interval: 1200}],
            [{type: 'shadow', count: 15, interval: 800}, {type: 'armored', count: 12, interval: 800}],
            [{type: 'flying', count: 30, interval: 350}, {type: 'elite', count: 15, interval: 600}],
            [{type: 'boss', count: 3, interval: 1500}]
        ],
        startGold: 400,
        startLives: 15,
        background: 'dark'
    },
    {
        id: 8,
        chapter: 2,
        name: '星河战争',
        difficulty: 4,
        path: [
            {x: 0, y: 300},
            {x: 200, y: 300},
            {x: 200, y: 100},
            {x: 450, y: 100},
            {x: 450, y: 550},
            {x: 700, y: 550},
            {x: 700, y: 200},
            {x: 950, y: 200},
            {x: 950, y: 450},
            {x: 1280, y: 450}
        ],
        waves: [
            [{type: 'normal', count: 20, interval: 1000}],
            [{type: 'fast', count: 20, interval: 500}, {type: 'normal', count: 15, interval: 800}],
            [{type: 'shadow', count: 10, interval: 1000}, {type: 'healer', count: 6, interval: 1200}],
            [{type: 'armored', count: 15, interval: 800}, {type: 'flying', count: 15, interval: 600}],
            [{type: 'elite', count: 10, interval: 800}, {type: 'shadow', count: 10, interval: 800}],
            [{type: 'normal', count: 60, interval: 250}],
            [{type: 'boss', count: 2, interval: 1500}, {type: 'healer', count: 8, interval: 1000}],
            [{type: 'flying', count: 35, interval: 300}, {type: 'armored', count: 15, interval: 600}],
            [{type: 'shadow', count: 20, interval: 600}, {type: 'elite', count: 18, interval: 500}],
            [{type: 'boss', count: 4, interval: 1000}]
        ],
        startGold: 450,
        startLives: 12,
        background: 'war'
    }
];

export const ENEMY_TYPES = {
    normal: {
        name: '普通怪',
        health: 100,
        speed: 60,
        armor: 0,
        reward: 10,
        color: 0x44aa44,
        scale: 1,
        emoji: '👾'
    },
    elite: {
        name: '精英怪',
        health: 300,
        speed: 48,
        armor: 5,
        reward: 25,
        color: 0xaa44aa,
        scale: 1.2,
        emoji: '👹'
    },
    fast: {
        name: '加速怪',
        health: 80,
        speed: 120,
        armor: 0,
        reward: 15,
        color: 0xaaaa44,
        scale: 0.8,
        emoji: '💨'
    },
    flying: {
        name: '飞行怪',
        health: 120,
        speed: 72,
        armor: 0,
        reward: 20,
        color: 0x44aaaa,
        scale: 1,
        emoji: '🦇'
    },
    armored: {
        name: '装甲怪',
        health: 500,
        speed: 36,
        armor: 15,
        reward: 40,
        color: 0x666666,
        scale: 1.3,
        emoji: '🛡️'
    },
    shadow: {
        name: '暗影怪',
        health: 150,
        speed: 84,
        armor: 0,
        reward: 30,
        color: 0x440044,
        scale: 1,
        ability: '闪避30%伤害',
        emoji: '👻'
    },
    healer: {
        name: '治疗怪',
        health: 200,
        speed: 42,
        armor: 0,
        reward: 35,
        color: 0x44ff44,
        scale: 1.1,
        ability: '周期性治疗周围敌人',
        emoji: '🧙'
    },
    boss: {
        name: 'BOSS',
        health: 2000,
        speed: 30,
        armor: 20,
        reward: 100,
        color: 0xff0000,
        scale: 2.5,
        ability: '周期性免疫伤害',
        emoji: '🐲'
    }
};

export const CHAPTERS = [
    { id: 1, name: '第一章', title: '星际序章', levels: 5, unlockCost: 0 },
    { id: 2, name: '第二章', title: '觉醒', levels: 10, unlockCost: 0 },
    { id: 3, name: '第三章', title: '挑战', levels: 15, unlockCost: 500 }
];
