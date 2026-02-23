export const LEVELS = [
    {
        id: 1,
        name: '第一章-序章',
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
        startLives: 20
    },
    {
        id: 2,
        name: '第二章-觉醒',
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
        startLives: 20
    }
];

export const ENEMY_TYPES = {
    normal: {
        health: 100,
        speed: 60,
        armor: 0,
        reward: 10,
        color: 0x44aa44,
        scale: 1
    },
    elite: {
        health: 300,
        speed: 48,
        armor: 5,
        reward: 25,
        color: 0xaa44aa,
        scale: 1.2
    },
    fast: {
        health: 80,
        speed: 120,
        armor: 0,
        reward: 15,
        color: 0xaaaa44,
        scale: 0.8
    },
    flying: {
        health: 120,
        speed: 72,
        armor: 0,
        reward: 20,
        color: 0x44aaaa,
        scale: 1
    },
    boss: {
        health: 2000,
        speed: 30,
        armor: 20,
        reward: 100,
        color: 0xff0000,
        scale: 2.5
    }
};
