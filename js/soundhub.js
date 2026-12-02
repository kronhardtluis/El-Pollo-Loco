import { OPTIONS } from "../models/options.js";

export class Soundhub {
    static character = {
        damage: new Audio("./audio/character/characterDamage.mp3"),
        dead: new Audio("./audio/character/characterDead.wav"),
        jump: new Audio("./audio/character/characterJump.wav"),
        run: new Audio("./audio/character/characterRun.mp3"),
        snoring: new Audio("./audio/character/characterSnoring.mp3"),
    };

    static chicken = {
        dead: new Audio("./audio/chicken/chickenDead2.mp3"),
    };

    static collectables = {
        bottle: new Audio("./audio/collectibles/bottleCollectSound.wav"),
        coins: new Audio("./audio/collectibles/collectSound.wav"),
    };

    static boss = {
        entrance: new Audio("audio/endboss/pollo_loco_boss_entrance.mp3"),
        loop: new Audio("audio/endboss/pollo_loco_boss_loop.mp3"),
    };

    static game = {
        loop: new Audio("audio/game/pollo_loco_level_loop.mp3"),
    };

    static throw = {
        break: new Audio("./audio/throwable/bottleBreak.mp3"),
    };

    static syncVolume() {
        for (const group of Object.values(this)) {
            for (const sound of Object.values(group)) {
                if (sound instanceof HTMLAudioElement) {
                    sound.volume = OPTIONS.volume;
                }
            }
        }
    }
}
