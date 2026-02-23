export const GAME_CONFIG = {
    GRID_SIZE: 80,
    CANVAS_WIDTH: 1280,
    CANVAS_HEIGHT: 720,
    UI_HEIGHT: 70,
    TOP_BAR_HEIGHT: 50,
    
    INITIAL_GOLD: 200,
    INITIAL_LIVES: 20,
    INITIAL_ENERGY: 100,
    MAX_ENERGY: 100,
    
    ENERGY_REGEN_RATE: 5,
    ENERGY_REGEN_INTERVAL: 5000,
    
    WAVE_BONUS_BASE: 50,
    WAVE_BONUS_MULTIPLIER: 10,
    
    TOWER_SELL_RATIO: 0.6,
    
    SKILL_COOLDOWNS: {
        missile: 60,
        freeze: 45,
        heal: 90,
        lightning: 30
    }
};

export function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

export function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function calculateUpgradeCost(baseCost, currentLevel) {
    return Math.floor(baseCost * currentLevel * 0.8);
}

export function calculateWaveMultiplier(waveNumber) {
    return 1 + (waveNumber - 1) * 0.1;
}

export function calculateStarRating(livesRemaining, totalLives) {
    const ratio = livesRemaining / totalLives;
    if (ratio >= 0.9) return 3;
    if (ratio >= 0.5) return 2;
    if (ratio >= 0.1) return 1;
    return 0;
}

export function calculateReward(stars, waveNumber) {
    const baseReward = 50;
    const starBonus = stars * 50;
    const waveBonus = waveNumber * 10;
    return baseReward + starBonus + waveBonus;
}

export const COLORS = {
    PRIMARY: 0x4488ff,
    SECONDARY: 0x44aa88,
    DANGER: 0xff4444,
    SUCCESS: 0x44ff44,
    WARNING: 0xffaa00,
    GOLD: 0xffcc00,
    PURPLE: 0xaa66ff,
    CYAN: 0x66ffff,
    
    BACKGROUND_DARK: 0x0a0a1a,
    BACKGROUND_LIGHT: 0x1a1a3a,
    
    TOWER_LASER: 0x00ffff,
    TOWER_CANNON: 0xff6600,
    TOWER_FROST: 0x88ccff,
    TOWER_THUNDER: 0xffff00,
    TOWER_FIRE: 0xff4400
};

export const ANIMATIONS = {
    BUILD: { duration: 300, scale: { from: 0, to: 1 }, ease: 'Back.easeOut' },
    UPGRADE: { duration: 400, scale: { from: 1, to: 1.3, to: 1 }, ease: 'Sine.easeInOut' },
    DAMAGE: { duration: 100, scale: { from: 1, to: 1.2 }, alpha: { from: 1, to: 0.5 }, ease: 'Sine.easeInOut' },
    DEATH: { duration: 300, scale: { from: 1, to: 2 }, alpha: { from: 1, to: 0 }, ease: 'Sine.easeIn' },
    WAVE_START: { duration: 500, scale: { from: 0.5, to: 1 }, alpha: { from: 0, to: 1 }, ease: 'Back.easeOut' }
};
