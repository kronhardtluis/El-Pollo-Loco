//#region Imports
import { ImageHub } from "../js/imagehub.js";
import { IntervalHub } from "../js/intervalhub.js";
import { Soundhub } from "../js/soundhub.js";
import { TimelineHub } from "../js/timelinehub.js";
import { Keyboard } from "./keyboard.class.js";
import { MovableObject } from "./moveable-object.class.js";
import { World } from "./world.class.js";
//#endregion

export class Endboss extends MovableObject {
    //#region Attributes
    energy;
    speed = 0;
    acceleration = 0.1;
    jumpStrength = 3.5;
    width = 400;
    height = 450;
    x = 100;
    y = -50;
    groundY = 450;
    rX;
    rY;
    rW;
    rH;
    offset = {
        top: 175,
        right: 50,
        bottom: 120,
        left: 80,
    };
    bossSpawned = false;
    frameCount = 0;
    levelEnd = 0;
    characterX = 100;

    cues = [];
    cueIndex = 0;
    activeTrack = "";
    //#endregion

    constructor(_levelEnd, _energy) {
        super();
        this.levelEnd = _levelEnd;
        this.energy = _energy;
        this.loadImage(ImageHub.boss.walk[1]);
        this.loadImages(ImageHub.boss.alert);
        this.loadImages(ImageHub.boss.attack);
        this.loadImages(ImageHub.boss.dead);
        this.loadImages(ImageHub.boss.hurt);
        this.loadImages(ImageHub.boss.walk);
        IntervalHub.startInterval(this.animate, 1000 / 60);
    }

    animate = () => {
        if (!this.bossSpawned && this.characterX >= this.levelEnd - 250){
            this.spawnBoss();
        }
        this.getRealFrame();
        this.moveLeft(this.speed);
        if (this.bossSpawned && World.cutscene && Keyboard.SKIP) this.setSkipXY();
        if (this.bossSpawned && !World.cutscene) this.bossFight();
        if (this.activeTrack === "loop") this.determineAnimation();
    };

    determineAnimation () {
        
    }

    bossFight() {
        const distanceToCharacter = this.x - this.characterX;
        if (distanceToCharacter > 300) this.speed += this.acceleration;
        else if (distanceToCharacter < 100) this.speed -= this.acceleration;
        else {
            this.speed -= Math.sign(this.speed) * this.acceleration * this.acceleration;
            if (Math.abs(this.speed) < 0.15) this.speed = 0;
        }
    }

    spawnBoss() {
        World.cutscene = true;
        this.bossSpawned = true;
        this.x = this.levelEnd + 400;
        this.rX = this.x + this.offset.left;
        this.height = 450;
        this.setCueTrack("entrance", TimelineHub.buildBossEntranceCues());
        IntervalHub.startInterval(this.applyGravity, 25);
        IntervalHub.startInterval(this.updateCues, 25);
        this.playMusic();
    }

    setSkipXY() {
        this.x = this.levelEnd;
        this.speedY = 0;
        this.y = 0;
    }

    setCueTrack(trackName, loadedCues) {
        this.cues = loadedCues;
        this.cueIndex = 0;
        this.activeTrack = trackName;
    }

    updateCues = () => {
        if (this.cueIndex < this.cues.length) {
            const audio = this.getActiveAudio();
            if (!audio.paused && !audio.ended) {
                const currentMs = audio.currentTime * 1000;
                while (
                    this.cueIndex < this.cues.length &&
                    this.cues[this.cueIndex].ms <= currentMs
                ) {
                    const cue = this.cues[this.cueIndex];
                    this.handleCue(cue);
                    this.cueIndex++;
                }
            }
        }
    };

    getActiveAudio() {
        if (this.activeTrack === "entrance") {
            return Soundhub.boss.entrance;
        } else if (this.activeTrack === "loop") {
            return Soundhub.boss.loop;
        }
    }

    handleCue(cue) {
        if (cue.type === "img") {
            this.applyImageCue(cue);
        } else {
            this.applyActionCue(cue);
            this.applyImageCue(cue);
        }
    }

    applyImageCue(cue) {
        const path = ImageHub.boss[cue.group][cue.index];
        this.img = this.imageCache[path];
    }

    applyActionCue(cue) {
        if (cue.type === "moveLeft") {
            this.speed = 2;
            this.speedY = 3.5;
        }
        if (cue.type === "stand") {
            this.speed = 0;
        }
    }

    playMusic() {
        const entrance = Soundhub.boss.entrance;
        const loop = Soundhub.boss.loop;
        const game = Soundhub.game.loop;
        game.pause();
        game.currentTime = 0;
        entrance.currentTime = 0;
        entrance.play();
        entrance.addEventListener(
            "ended",
            () => {
                loop.currentTime = 0;
                loop.loop = true;
                loop.play();
                this.activeTrack = "loop";
            },
            { once: true },
        );
    }
    // offset der Hitbox
    getRealFrame() {
        this.rX = this.x + this.offset.left;
        this.rY = this.y + this.offset.top;
        this.rW = this.width - this.offset.left - this.offset.right;
        this.rH = this.height - this.offset.top - this.offset.bottom;
    }
}
