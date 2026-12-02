export class TimelineHub {
    static frameTimings = {
        bossEntrance: {
            walk1: [
                8000, 9150, 12930, 13220, 13390, 13530, 13670, 13860, 14020,
                14180, 14330, 14500, 14690, 14850, 15030, 15230, 15370, 15530,
                15720, 16600, 17380, 17700, 18000, 18350, 18580, 21940, 22240,
                22420, 22540, 22690, 22860, 23010,
            ],
            walk3: [7900, 9000, 16500, 18250],
            alert0: [23180],
            alert1: [23380],
            alert2: [23580],
            alert3: [23780],
            alert4: [23980, 27340, 28080],
            alert5: [24460, 25380, 26660, 27400, 28550, 29730, 33740],
            alert6: [25150],
            alert7: [33800],
            alert8: [
                11700, 13020, 13320, 13480, 13630, 13780, 13960, 14120, 14280,
                14440, 14610, 14790, 14960, 15130, 15310, 15500, 15680, 17110,
                17450, 17830, 18130, 18380, 20530, 22020, 22310, 22480, 22630,
                22780, 22960, 23120,
            ],
            attack0: [25800, 28760],
            attack1: [29850, 32000],
            attack2: [30680, 33590],
            attack3: [32330],
            attack4: [34400],
            attack5: [34610, 35000, 35400, 35800],
            attack8: [34800, 35200, 35600],
            attack9: [34000],
        },
        bossAttack: {
            attack5: [34610, 35000, 35400, 35800],
            attack8: [34800, 35200, 35600],
        }
    };

    static actionCues = {
        bossEntrance: [
            { ms: 920, type: "moveLeft", group: "walk", index: 0 },
            { ms: 1840, type: "stand", group: "walk", index: 1 },
            { ms: 3690, type: "moveLeft", group: "walk", index: 2 },
            { ms: 4610, type: "stand", group: "walk", index: 1 },
            { ms: 6460, type: "moveLeft", group: "walk", index: 0 },
            { ms: 7380, type: "stand", group: "walk", index: 1 },
        ],
        bossFight: [
            
        ]
    };

    static buildBossEntranceCues() {
        const timings = this.frameTimings.bossEntrance;
        const actions = this.actionCues.bossEntrance;
        const imageCues = [];
        for(const [frameKey, timestamps] of Object.entries(timings)) {
            const match = frameKey.match(/^(walk|alert|attack)(\d+)$/);
            const group = match[1];
            const index = Number(match[2]);
            for(const ms of timestamps) {
                imageCues.push({ ms, type: "img", group, index});
            }
        }
        return  [...imageCues, ...actions].sort((a, b) => a.ms - b.ms);
    }
}
