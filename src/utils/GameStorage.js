export class GameStorage {
    constructor() {
        this.STORAGE_KEY = 'star_guardian_save';
        this.STATS_KEY = 'star_guardian_stats';
    }

    saveGame(gameState) {
        try {
            const saveData = {
                version: '1.0.0',
                timestamp: Date.now(),
                gold: gameState.gold || 0,
                gems: gameState.gems || 0,
                lives: gameState.lives || 20,
                unlockedLevels: gameState.unlockedLevels || [1],
                stars: gameState.stars || {},
                ownedSkins: gameState.ownedSkins || [],
                ownedItems: gameState.ownedItems || [],
                subscription: gameState.subscription || null,
                settings: gameState.settings || this.getDefaultSettings()
            };
            
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(saveData));
            return true;
        } catch (e) {
            console.error('Save failed:', e);
            return false;
        }
    }

    loadGame() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            if (!data) return null;
            
            const saveData = JSON.parse(data);
            
            if (saveData.version !== '1.0.0') {
                return this.migrateSave(saveData);
            }
            
            return saveData;
        } catch (e) {
            console.error('Load failed:', e);
            return null;
        }
    }

    migrateSave(oldData) {
        return {
            version: '1.0.0',
            timestamp: oldData.timestamp || Date.now(),
            gold: oldData.gold || 0,
            gems: oldData.gems || 0,
            lives: oldData.lives || 20,
            unlockedLevels: oldData.unlockedLevels || [1],
            stars: oldData.stars || {},
            ownedSkins: oldData.ownedSkins || [],
            ownedItems: oldData.ownedItems || [],
            subscription: oldData.subscription || null,
            settings: oldData.settings || this.getDefaultSettings()
        };
    }

    clearSave() {
        localStorage.removeItem(this.STORAGE_KEY);
    }

    getDefaultSettings() {
        return {
            musicVolume: 0.7,
            sfxVolume: 0.8,
            quality: 'high',
            vibration: true,
            notifications: true
        };
    }

    saveStats(stats) {
        try {
            const existingStats = this.loadStats();
            const newStats = {
                ...existingStats,
                ...stats,
                lastPlayed: Date.now(),
                totalPlayTime: (existingStats.totalPlayTime || 0) + (stats.playTime || 0)
            };
            
            localStorage.setItem(this.STATS_KEY, JSON.stringify(newStats));
            return true;
        } catch (e) {
            console.error('Stats save failed:', e);
            return false;
        }
    }

    loadStats() {
        try {
            const data = localStorage.getItem(this.STATS_KEY);
            return data ? JSON.parse(data) : this.getDefaultStats();
        } catch (e) {
            return this.getDefaultStats();
        }
    }

    getDefaultStats() {
        return {
            totalKills: 0,
            totalGoldEarned: 0,
            totalGoldSpent: 0,
            totalGamesPlayed: 0,
            totalGamesWon: 0,
            totalEnemiesSpawned: 0,
            totalTowersBuilt: 0,
            totalSkillsUsed: 0,
            longestWinStreak: 0,
            currentWinStreak: 0,
            highestLevel: 1,
            totalPlayTime: 0,
            firstPlayTime: Date.now(),
            lastPlayed: Date.now()
        };
    }

    updateStats(eventType, value = 1) {
        const stats = this.loadStats();
        
        switch (eventType) {
            case 'kill':
                stats.totalKills += value;
                break;
            case 'earnGold':
                stats.totalGoldEarned += value;
                break;
            case 'spendGold':
                stats.totalGoldSpent += value;
                break;
            case 'playGame':
                stats.totalGamesPlayed += 1;
                stats.currentWinStreak = 0;
                break;
            case 'winGame':
                stats.totalGamesWon += 1;
                stats.currentWinStreak += 1;
                if (stats.currentWinStreak > stats.longestWinStreak) {
                    stats.longestWinStreak = stats.currentWinStreak;
                }
                break;
            case 'spawnEnemy':
                stats.totalEnemiesSpawned += value;
                break;
            case 'buildTower':
                stats.totalTowersBuilt += value;
                break;
            case 'useSkill':
                stats.totalSkillsUsed += value;
                break;
            case 'playTime':
                stats.totalPlayTime += value;
                break;
        }
        
        stats.lastPlayed = Date.now();
        this.saveStats(stats);
        return stats;
    }
}

export class DailyRewardSystem {
    constructor(storage) {
        this.storage = storage;
        this.REWARD_KEY = 'star_guardian_daily';
    }

    getDailyStatus() {
        try {
            const data = localStorage.getItem(this.REWARD_KEY);
            if (!data) {
                return this.getInitialStatus();
            }
            
            const status = JSON.parse(data);
            const now = Date.now();
            const lastClaim = status.lastClaim || 0;
            const daysSinceLastClaim = Math.floor((now - lastClaim) / (24 * 60 * 60 * 1000));
            
            if (daysSinceLastClaim >= 1) {
                status.canClaim = true;
                if (daysSinceLastClaim >= 2) {
                    status.streak = 0;
                }
            } else {
                status.canClaim = false;
            }
            
            return status;
        } catch (e) {
            return this.getInitialStatus();
        }
    }

    getInitialStatus() {
        return {
            streak: 0,
            lastClaim: 0,
            canClaim: true,
            totalDays: 0,
            rewards: [
                { day: 1, gold: 100, gems: 10 },
                { day: 2, gold: 150, gems: 15 },
                { day: 3, gold: 200, gems: 20 },
                { day: 4, gold: 250, gems: 25 },
                { day: 5, gold: 300, gems: 30, special: '体力药水' },
                { day: 6, gold: 350, gems: 35 },
                { day: 7, gold: 500, gems: 100, special: '黄金月卡(1天)' }
            ]
        };
    }

    claimReward() {
        const status = this.getDailyStatus();
        
        if (!status.canClaim) {
            return { success: false, message: '今日已领取' };
        }
        
        const dayIndex = status.streak % 7;
        const reward = status.rewards[dayIndex];
        
        status.streak += 1;
        status.lastClaim = Date.now();
        status.canClaim = false;
        status.totalDays += 1;
        
        localStorage.setItem(this.REWARD_KEY, JSON.stringify(status));
        
        return {
            success: true,
            reward: reward,
            streak: status.streak,
            message: `领取成功！连续签到${status.streak}天`
        };
    }
}

export class AnalyticsManager {
    constructor() {
        this.events = [];
        this.maxEvents = 100;
    }

    trackEvent(eventName, params = {}) {
        const event = {
            name: eventName,
            params: params,
            timestamp: Date.now(),
            sessionId: this.getSessionId()
        };
        
        this.events.push(event);
        
        if (this.events.length > this.maxEvents) {
            this.events.shift();
        }
        
        this.logEvent(event);
        
        return event;
    }

    getSessionId() {
        let sessionId = sessionStorage.getItem('session_id');
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            sessionStorage.setItem('session_id', sessionId);
        }
        return sessionId;
    }

    logEvent(event) {
        const log = {
            event: event.name,
            ...event.params,
            time: new Date(event.timestamp).toISOString()
        };
        
        console.log(`[Analytics] ${JSON.stringify(log)}`);
    }

    trackGameStart(levelId) {
        this.trackEvent('game_start', { level_id: levelId });
    }

    trackLevelComplete(levelId, stars, time) {
        this.trackEvent('level_complete', {
            level_id: levelId,
            stars: stars,
            completion_time: time
        });
    }

    trackLevelFailed(levelId, reason) {
        this.trackEvent('level_failed', {
            level_id: levelId,
            reason: reason
        });
    }

    trackTowerBuild(towerType, level) {
        this.trackEvent('tower_build', {
            tower_type: towerType,
            tower_level: level
        });
    }

    trackTowerUpgrade(towerType, fromLevel, toLevel) {
        this.trackEvent('tower_upgrade', {
            tower_type: towerType,
            from_level: fromLevel,
            to_level: toLevel
        });
    }

    trackSkillUse(skillId) {
        this.trackEvent('skill_use', { skill_id: skillId });
    }

    trackPurchase(itemId, currency, amount) {
        this.trackEvent('purchase', {
            item_id: itemId,
            currency: currency,
            amount: amount
        });
    }

    trackAchievementUnlock(achievementId) {
        this.trackEvent('achievement_unlock', {
            achievement_id: achievementId
        });
    }

    getEvents() {
        return [...this.events];
    }

    clearEvents() {
        this.events = [];
    }
}

export default {
    GameStorage,
    DailyRewardSystem,
    AnalyticsManager
};
