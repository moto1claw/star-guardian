export class AudioManager {
    constructor(scene) {
        this.scene = scene;
        this.sounds = {};
        this.musicVolume = 0.7;
        this.sfxVolume = 0.8;
        this.musicEnabled = true;
        this.sfxEnabled = true;
        this.currentMusic = null;
    }

    init() {
        this.createSounds();
    }

    createSounds() {
        this.sounds = {
            click: { freq: 800, duration: 0.1, type: 'sine' },
            build: { freq: 400, duration: 0.2, type: 'square' },
            upgrade: { freq: 600, duration: 0.3, type: 'sine' },
            shoot: { freq: 300, duration: 0.05, type: 'sawtooth' },
            enemyDeath: { freq: 200, duration: 0.2, type: 'square' },
            waveStart: { freq: 500, duration: 0.4, type: 'sine' },
            skillUse: { freq: 700, duration: 0.3, type: 'sine' },
            levelComplete: { freq: 800, duration: 0.5, type: 'sine' },
            gameOver: { freq: 200, duration: 0.8, type: 'sawtooth' },
            buttonHover: { freq: 600, duration: 0.05, type: 'sine' }
        };
    }

    play(soundName, volume = null) {
        if (!this.sfxEnabled) return;
        
        const sound = this.sounds[soundName];
        if (!sound) return;

        const vol = volume !== null ? volume : this.sfxVolume;
        
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = sound.freq;
            oscillator.type = sound.type;
            
            gainNode.gain.setValueAtTime(vol * 0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + sound.duration);
        } catch (e) {
            console.log('Audio not supported');
        }
    }

    playMusic(musicName) {
        if (!this.musicEnabled || !this.musicEnabled) return;
        
        if (this.currentMusic) {
            this.currentMusic.stop();
        }
        
        this.currentMusic = this.scene.sound.add(musicName, {
            volume: this.musicVolume,
            loop: true
        });
        
        this.currentMusic.play();
    }

    stopMusic() {
        if (this.currentMusic) {
            this.currentMusic.stop();
            this.currentMusic = null;
        }
    }

    setMusicVolume(volume) {
        this.musicVolume = volume;
        if (this.currentMusic) {
            this.currentMusic.setVolume(volume);
        }
    }

    setSfxVolume(volume) {
        this.sfxVolume = volume;
    }

    toggleMusic(enabled) {
        this.musicEnabled = enabled;
        if (!enabled) {
            this.stopMusic();
        }
    }

    toggleSfx(enabled) {
        this.sfxEnabled = enabled;
    }
}

export default AudioManager;
