/**
 * ambientSounds.js
 * ================
 * 程序化生成环境音效 (使用 Web Audio API)
 * 在浏览器中直接生成，无需外部文件，完全在中国可访问
 */

export class AmbientSoundGenerator {
    constructor() {
        this.audioContext = null;
        this.activeNodes = [];
        this.activeIntervals = [];
        this.isInitialized = false;
        this.isPlaying = false;
    }

    async init() {
        if (this.isInitialized) return;
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.isInitialized = true;
        // Resume AudioContext if it's suspended (browser autoplay policy)
        if (this.audioContext.state === 'suspended') {
            await this.audioContext.resume();
        }
    }

    async stopAll() {
        console.log('🛑 AmbientSoundGenerator.stopAll called, nodes:', this.activeNodes.length, 'context state:', this.audioContext?.state);

        // 停止所有音频节点 - 立即停止所有正在播放的声音
        this.activeNodes.forEach((node, index) => {
            try {
                if (node.stop) {
                    // 立即停止，而不是等待
                    node.stop(this.audioContext.currentTime + 0.01);
                    console.log(`🛑 Stopped node ${index}: ${node.type || 'unknown'}`);
                }
                // 断开所有连接
                if (node.disconnect) {
                    node.disconnect();
                }
            } catch (e) {
                console.log(`🛑 Error stopping node ${index}:`, e.message);
            }
        });

        // 清除所有定时器
        this.activeIntervals.forEach(interval => {
            try {
                clearInterval(interval);
            } catch (e) {
                // Ignore
            }
        });

        // 清空数组
        this.activeNodes = [];
        this.activeIntervals = [];

        // 不要暂停 AudioContext，因为这会影响后续播放
        // 只是停止所有节点就够了

        this.isPlaying = false;

        console.log('🛑 AmbientSoundGenerator.stopAll completed');
    }

    async resume() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            try {
                await this.audioContext.resume();
            } catch (e) {
                console.error('Error resuming AudioContext:', e);
            }
        }
    }

    // 生成粉红噪声
    createPinkNoise(duration) {
        const ctx = this.audioContext;
        const bufferSize = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        // Pink noise using Paul Kellett's refined method
        let b0, b1, b2, b3, b4, b5, b6;
        b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
            data[i] *= 0.11; // Compensate for gain
            b6 = white * 0.115926;
        }
        return buffer;
    }

    // 生成雨声 - 轻柔细雨 (更多高频，更像雨滴打在物体上)
    async generateRain(duration = 60) {
        await this.init();
        await this.resume();
        this.stopAll();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 创建多个噪声源模拟雨滴打在树叶和地面
        for (let i = 0; i < 20; i++) {
            const noise = ctx.createBufferSource();
            noise.buffer = this.createPinkNoise(duration);

            // 雨声需要更高频
            const filter = ctx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(2000 + Math.random() * 1500, now);
            filter.Q.value = 0.8;

            // 随机强度模拟不同雨滴
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.008 + Math.random() * 0.006, now + 1);
            // 雨声的随机变化
            gain.gain.linearRampToValueAtTime(0.012 + Math.random() * 0.004, now + duration * 0.5);
            gain.gain.linearRampToValueAtTime(0.008, now + duration);
            gain.gain.linearRampToValueAtTime(0, now + duration + 2);

            noise.connect(filter).connect(gain).connect(ctx.destination);
            noise.start(now + Math.random() * 2);
            noise.loop = true;

            this.activeNodes.push(noise);
        }
        console.log(`🎵 generateRain completed with ${this.activeNodes.length} active nodes`);
    }

    // 生成风声 - 山间微风
    async generateWind(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 创建多个风声层
        for (let i = 0; i < 6; i++) {
            const noise = ctx.createBufferSource();
            noise.buffer = this.createPinkNoise(duration);

            // 带通滤波器创造风吹过的效果
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(300 + i * 100, now);
            filter.Q.value = 1 + Math.random();

            // 低频振荡器模拟风的强弱变化
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.1, now);
            lfoGain.gain.setValueAtTime(100, now);
            lfo.connect(lfoGain).connect(filter.frequency);
            lfo.start(now);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.025, now + 4);
            gain.gain.linearRampToValueAtTime(0.035, now + duration - 5);
            gain.gain.linearRampToValueAtTime(0, now + duration);

            noise.connect(filter).connect(gain).connect(ctx.destination);
            noise.start(now + Math.random() * 2);
            noise.loop = true;

            this.activeNodes.push(noise, lfo);
        }
        console.log(`🎵 generateWind completed with ${this.activeNodes.length} active nodes`);
    }

    // 生成钟声 - 空灵颂钵
    async generateBells(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 颂钵频率 - 更低的基频，丰富的泛音
        const baseFreq = 220; // A3
        const harmonics = [1, 1.5, 2, 3, 4, 5, 7, 9];

        const playBowl = (time, volume = 1) => {
            harmonics.forEach((ratio, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = i === 0 ? 'sine' : 'triangle';
                osc.frequency.setValueAtTime(baseFreq * ratio, time);

                // 泛音衰减更快
                const decay = 2 + (i * 0.5);
                gain.gain.setValueAtTime(0, time);
                gain.gain.linearRampToValueAtTime(0.15 * volume / (i + 1), time + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.05 * volume / (i + 1), time + 0.5);
                gain.gain.exponentialRampToValueAtTime(0.001, time + decay);

                osc.connect(gain).connect(ctx.destination);
                osc.start(time);
                osc.stop(time + decay);

                // 添加到活跃节点数组以便停止
                this.activeNodes.push(osc);
            });
        };

        // 播放颂钵敲击
        for (let j = 0; j < Math.floor(duration / 12); j++) {
            const time = now + j * 12;
            playBowl(time, 1);
            // 偶尔添加回音
            if (Math.random() > 0.5) {
                playBowl(time + 6, 0.5);
            }
        }

        console.log(`🎵 generateBells completed with ${this.activeNodes.length} active nodes`);
    }

    // 生成冥想音 - 深度禅音 (非常低频的嗡鸣)
    async generateMeditation(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 更低的基础频率，更深沉的禅音
        const baseFreq = 110; // A2 - 比雨声低很多
        const sacredRatios = [1, 1.33, 1.5, 2, 2.66, 3]; // 神圣和声比例

        sacredRatios.forEach((ratio, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            // 混合波形创造更丰富的低频
            osc.type = i % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(baseFreq * ratio, now);

            // 非常缓慢的音量变化，比雨声更慢
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.03, now + 12);
            // 深呼吸般的极慢变化 (20秒周期)
            for (let t = 12; t < duration; t += 20) {
                gain.gain.linearRampToValueAtTime(0.04, now + t + 8);
                gain.gain.linearRampToValueAtTime(0.03, now + t + 10);
            }
            gain.gain.linearRampToValueAtTime(0, now + duration);

            osc.connect(gain).connect(ctx.destination);
            osc.start(now);
            osc.stop(now + duration);

            this.activeNodes.push(osc);
        });

        console.log(`🎵 generateMeditation completed with ${this.activeNodes.length} active nodes`);
    }

    // 生成潮汐声 - 治愈系海浪
    async generateWaves(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 创建海浪的层叠效果
        for (let i = 0; i < 8; i++) {
            const noise = ctx.createBufferSource();
            noise.buffer = this.createPinkNoise(duration);

            // 低通滤波器模拟海浪的低频特性
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(200 + i * 30, now);
            filter.Q.value = 0.3;

            // 海浪的起伏包络
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            lfo.frequency.setValueAtTime(0.08 + Math.random() * 0.04, now); // 约12-25秒一个周期
            lfoGain.gain.setValueAtTime(80, now);
            lfo.connect(lfoGain).connect(filter.frequency);
            lfo.start(now);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.04 + Math.random() * 0.02, now + 3);
            gain.gain.linearRampToValueAtTime(0.06, now + duration - 3);
            gain.gain.linearRampToValueAtTime(0, now + duration);

            noise.connect(filter).connect(gain).connect(ctx.destination);
            noise.start(now + Math.random() * 2);
            noise.loop = true;

            this.activeNodes.push(noise, lfo);
        }
        console.log(`🎵 generateWaves completed with ${this.activeNodes.length} active nodes`);
    }

    // 生成溪流声 - 清澈小溪
    async generateStream(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 溪流需要更高频的噪声
        for (let i = 0; i < 10; i++) {
            const noise = ctx.createBufferSource();
            noise.buffer = this.createPinkNoise(duration);

            // 高通滤波器模拟水流的高频特性
            const filter = ctx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(1200 + Math.random() * 800, now);

            // 瀑布/水花效果
            const randomFilter = ctx.createBiquadFilter();
            randomFilter.type = 'bandpass';
            randomFilter.frequency.setValueAtTime(2000 + Math.random() * 2000, now);
            randomFilter.Q.value = 5;

            const randomLfo = ctx.createOscillator();
            const randomLfoGain = ctx.createGain();
            randomLfo.frequency.setValueAtTime(5 + Math.random() * 5, now);
            randomLfoGain.gain.setValueAtTime(500, now);
            randomLfo.connect(randomLfoGain).connect(randomFilter.frequency);
            randomLfo.start(now);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.03, now + 2);
            // 溪流的不规则变化
            gain.gain.linearRampToValueAtTime(0.04 + Math.random() * 0.01, now + duration * 0.3);
            gain.gain.linearRampToValueAtTime(0.03, now + duration * 0.7);
            gain.gain.linearRampToValueAtTime(0, now + duration);

            noise.connect(filter);
            noise.connect(randomFilter);
            randomFilter.connect(gain).connect(ctx.destination);
            noise.start(now + Math.random() * 1.5);
            noise.loop = true;

            this.activeNodes.push(noise, randomLfo);
        }
        console.log(`🎵 generateStream completed with ${this.activeNodes.length} active nodes`);
    }

    // 生成虫鸣声 - 夜晚虫鸣
    async generateInsects(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 蟋蟀和蝉的叫声
        const cricketFreqs = [4000, 4200, 4500, 4800, 5000];

        for (let i = 0; i < 40; i++) {
            const startTime = now + Math.random() * duration;
            const freq = cricketFreqs[Math.floor(Math.random() * cricketFreqs.length)];
            const duration_ = 0.3 + Math.random() * 0.4;

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            // 蝉的音色 - 带有颤音
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, startTime);

            // 颤音效果
            const vibrato = ctx.createOscillator();
            const vibratoGain = ctx.createGain();
            vibrato.frequency.setValueAtTime(30 + Math.random() * 20, startTime);
            vibratoGain.gain.setValueAtTime(50, startTime);
            vibrato.connect(vibratoGain).connect(osc.frequency);
            vibrato.start(startTime);
            vibrato.stop(startTime + duration_);

            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(0.02, startTime + 0.01);
            gain.gain.linearRampToValueAtTime(0.01, startTime + duration_);

            osc.connect(gain).connect(ctx.destination);
            osc.start(startTime);
            osc.stop(startTime + duration_);

            // 添加所有节点到活跃数组
            this.activeNodes.push(osc, vibrato);
        }

        console.log(`🎵 generateInsects completed with ${this.activeNodes.length} active nodes`);
    }

    // 生成钢琴音 - 用于古典音乐
    async generatePianoTone(freq, startTime, duration, velocity = 0.5) {
        const ctx = this.audioContext;

        // 创建多个振荡器模拟钢琴的泛音结构
        const harmonics = [
            { ratio: 1, type: 'sine', gain: 1.0 },
            { ratio: 2, type: 'sine', gain: 0.6 },
            { ratio: 3, type: 'sine', gain: 0.4 },
            { ratio: 4, type: 'sine', gain: 0.25 },
            { ratio: 5, type: 'sine', gain: 0.2 },
            { ratio: 6, type: 'triangle', gain: 0.15 },
            { ratio: 7, type: 'sine', gain: 0.1 },
        ];

        harmonics.forEach((harmonic, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc.type = harmonic.type;
            osc.frequency.setValueAtTime(freq * harmonic.ratio, startTime);

            // 钢琴的 ADSR 包络
            const attack = 0.01;
            const decay = 0.3;
            const sustain = 0.3;
            const release = 0.5;

            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(velocity * harmonic.gain * 0.3, startTime + attack);
            gain.gain.linearRampToValueAtTime(velocity * harmonic.gain * 0.2, startTime + attack + decay);
            gain.gain.linearRampToValueAtTime(velocity * harmonic.gain * sustain * 0.2, startTime + attack + decay + duration);
            gain.gain.linearRampToValueAtTime(0, startTime + attack + decay + duration + release);

            // 低通滤波器模拟钢琴的自然音色
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(freq * 10, startTime);
            filter.frequency.exponentialRampToValueAtTime(freq * 3, startTime + attack + decay + duration + release);

            osc.connect(filter).connect(gain).connect(ctx.destination);
            osc.start(startTime);
            osc.stop(startTime + attack + decay + duration + release + 0.1);

            this.activeNodes.push(osc);
        });
    }

    // 生成月光第一乐章风格 (贝多芬)
    async generateMoonlightSonata(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 月光奏鸣曲第一乐章的简化版本 - C# minor
        const notes = [
            // C# minor 著名的三连音伴奏
            { freq: 130.81, duration: 2.5, start: 0 },    // C3
            { freq: 164.81, duration: 2.5, start: 2.5 },  // E3
            { freq: 196.00, duration: 2.5, start: 5.0 },  // G3
            { freq: 130.81, duration: 2.5, start: 7.5 },  // C3
            { freq: 164.81, duration: 2.5, start: 10.0 }, // E3
            { freq: 196.00, duration: 2.5, start: 12.5 }, // G3

            // 第二部分
            { freq: 146.83, duration: 2.5, start: 15.0 }, // D3
            { freq: 174.61, duration: 2.5, start: 17.5 }, // F3
            { freq: 220.00, duration: 2.5, start: 20.0 }, // A3
            { freq: 146.83, duration: 2.5, start: 22.5 }, // D3
            { freq: 174.61, duration: 2.5, start: 25.0 }, // F3
            { freq: 220.00, duration: 2.5, start: 27.5 }, // A3

            // 旋律部分（高八度）
            { freq: 277.18, duration: 3.0, start: 30.0, velocity: 0.7 }, // C#4
            { freq: 329.63, duration: 3.0, start: 33.0, velocity: 0.7 }, // E4
            { freq: 392.00, duration: 3.0, start: 36.0, velocity: 0.7 }, // G4
            { freq: 277.18, duration: 3.0, start: 39.0, velocity: 0.7 }, // C#4
            { freq: 329.63, duration: 3.0, start: 42.0, velocity: 0.7 }, // E4
            { freq: 392.00, duration: 3.0, start: 45.0, velocity: 0.7 }, // G4
        ];

        notes.forEach(note => {
            this.generatePianoTone(
                note.freq,
                now + note.start,
                note.duration,
                note.velocity || 0.4
            );
        });
    }

    // 生成吉诺佩蒂第1号风格 (萨蒂)
    async generateGymnopedie1(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 吉诺佩蒂第1号 - G major, 极简风格
        const notes = [
            // 低音
            { freq: 196.00, duration: 4.0, start: 0, velocity: 0.5 },    // G3
            { freq: 220.00, duration: 4.0, start: 4.0, velocity: 0.5 },  // A3
            { freq: 246.94, duration: 4.0, start: 8.0, velocity: 0.5 },  // B3
            { freq: 293.66, duration: 4.0, start: 12.0, velocity: 0.5 }, // D4

            // 旋律 - 极简缓慢
            { freq: 392.00, duration: 2.0, start: 0.5, velocity: 0.6 },  // G4
            { freq: 440.00, duration: 2.0, start: 2.5, velocity: 0.6 },  // A4
            { freq: 493.88, duration: 2.0, start: 4.5, velocity: 0.6 },  // B4
            { freq: 392.00, duration: 2.0, start: 6.5, velocity: 0.6 },  // G4
            { freq: 349.23, duration: 2.0, start: 8.5, velocity: 0.6 },  // F4

            // 第二段
            { freq: 196.00, duration: 4.0, start: 16.0, velocity: 0.5 },   // G3
            { freq: 246.94, duration: 4.0, start: 20.0, velocity: 0.5 },   // B3
            { freq: 293.66, duration: 4.0, start: 24.0, velocity: 0.5 },   // D4
            { freq: 392.00, duration: 4.0, start: 28.0, velocity: 0.5 },   // G4
        ];

        notes.forEach(note => {
            this.generatePianoTone(
                note.freq,
                now + note.start,
                note.duration,
                note.velocity || 0.4
            );
        });
    }

    // 生成月光风格 (德彪西)
    async generateClairDeLune(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 月光 - Db major, 印象派风格
        const notes = [
            // 开头的琶音
            { freq: 277.18, duration: 1.5, start: 0, velocity: 0.4 },  // C#4
            { freq: 349.23, duration: 1.5, start: 0.5, velocity: 0.4 }, // F4
            { freq: 440.00, duration: 1.5, start: 1.0, velocity: 0.4 }, // A4
            { freq: 554.37, duration: 2.0, start: 1.5, velocity: 0.5 }, // C#5

            { freq: 311.13, duration: 1.5, start: 3.0, velocity: 0.4 }, // Eb4
            { freq: 392.00, duration: 1.5, start: 3.5, velocity: 0.4 }, // G4
            { freq: 493.88, duration: 1.5, start: 4.0, velocity: 0.4 }, // B4
            { freq: 622.25, duration: 2.0, start: 4.5, velocity: 0.5 }, // Eb5

            // 旋律
            { freq: 554.37, duration: 3.0, start: 6.0, velocity: 0.6 }, // C#5
            { freq: 493.88, duration: 3.0, start: 9.0, velocity: 0.6 }, // B4
            { freq: 554.37, duration: 3.0, start: 12.0, velocity: 0.6 }, // C#5
            { freq: 622.25, duration: 3.0, start: 15.0, velocity: 0.6 }, // Eb5
        ];

        notes.forEach(note => {
            this.generatePianoTone(
                note.freq,
                now + note.start,
                note.duration,
                note.velocity || 0.4
            );
        });
    }

    // 生成夜曲 Op.9 No.2 风格 (肖邦)
    async generateNocturneOp92(duration = 60) {
        await this.init();

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // 夜曲 - Eb major, 浪漫风格
        const notes = [
            // 左手伴奏
            { freq: 155.56, duration: 4.0, start: 0, velocity: 0.4 },   // Eb3
            { freq: 155.56, duration: 2.0, start: 0.5, velocity: 0.3 }, // Eb3
            { freq: 196.00, duration: 2.0, start: 2.5, velocity: 0.3 }, // G3

            { freq: 185.00, duration: 4.0, start: 4.0, velocity: 0.4 }, // F#3
            { freq: 185.00, duration: 2.0, start: 4.5, velocity: 0.3 }, // F#3
            { freq: 233.08, duration: 2.0, start: 6.5, velocity: 0.3 }, // Bb3

            // 右手旋律
            { freq: 311.13, duration: 1.0, start: 0.5, velocity: 0.6 },  // Eb4
            { freq: 392.00, duration: 1.0, start: 1.5, velocity: 0.6 },  // G4
            { freq: 466.16, duration: 1.0, start: 2.5, velocity: 0.6 },  // Bb4
            { freq: 554.37, duration: 1.0, start: 3.5, velocity: 0.6 },  // C#5
        ];

        notes.forEach(note => {
            this.generatePianoTone(
                note.freq,
                now + note.start,
                note.duration,
                note.velocity || 0.4
            );
        });
    }
}

// 创建单例实例并导出
export const ambientGenerator = new AmbientSoundGenerator();