import { Random } from './random.js';
import { PuzzleState } from './puzzle.js';

/**
 * world.js - Game world state, inventory, and interaction orchestrator.
 * Puzzle flow:
 * 1. Player starts with Oil Can and Brass Key.
 * 2. Use Oil Can on Brass Mantel Clock -> lubricates dry gears.
 * 3. Use Brass Key on Oiled Clock -> winds clock, chimes, hands spin to midnight.
 * 4. Click Dusty Music Box (after clock is wound) -> opens box, plays melody, triggers win state.
 * 5. Clicking Round Window at any time shows time dialogue.
 */
export class World {
  constructor(seed = 1) {
    this.rng = new Random(seed);
    this.state = 'title'; // 'title' | 'play' | 'win'
    this.time = 0;
    this.selectedItem = null;

    this.inventory = [
      { id: 'oil', name: 'Oil Can', desc: 'A small brass oiler.' },
      { id: 'key', name: 'Brass Key', desc: 'A heavy brass key with ornate teeth.' }
    ];

    this.dialogue = {
      speaker: 'Marlow',
      text: 'Ah, another quiet evening in the workshop. The clocks await.',
      portrait: 'neutral'
    };

    this.hint = 'Click a hotspot, or an inventory item then a hotspot.';

    this.puzzle = new PuzzleState();

    this.hotspots = [
      {
        id: 'clock',
        name: 'Brass Mantel Clock',
        x: 480, y: 340, w: 110, h: 170, type: 'rect'
      },
      {
        id: 'musicBox',
        name: 'Dusty Music Box',
        x: 820, y: 460, w: 90, h: 65, type: 'rect'
      },
      {
        id: 'window',
        name: 'Round Window',
        x: 980, y: 190, r: 85, type: 'circle'
      }
    ];

    this.dustMotes = [];
    for (let i = 0; i < 35; i++) {
      this.dustMotes.push({
        x: this.rng.range(100, 1180),
        y: this.rng.range(100, 700),
        vx: this.rng.range(-0.25, 0.25),
        vy: this.rng.range(-0.15, 0.15),
        r: this.rng.range(1, 3.5),
        alpha: this.rng.range(0.3, 0.8)
      });
    }
  }

  updateWorldSimulation(dt) {
    this.time += dt;
    for (const m of this.dustMotes) {
      m.x += m.vx;
      m.y += m.vy;
      if (m.x < 50) m.x = 1230;
      if (m.x > 1230) m.x = 50;
      if (m.y < 50) m.y = 750;
      if (m.y > 750) m.y = 50;
    }
    this.puzzle.update(dt);
  }

  setDialogueMessage(text, speaker = 'Marlow', portrait = 'neutral') {
    this.dialogue.text = text;
    this.dialogue.speaker = speaker;
    this.dialogue.portrait = portrait;
  }

  selectInventoryItem(id) {
    if (this.selectedItem === id) {
      this.selectedItem = null;
      this.setDialogueMessage('Put the item back.');
    } else {
      this.selectedItem = id;
      const item = this.inventory.find(i => i.id === id);
      if (item) {
        this.setDialogueMessage(`Selected: ${item.name}. Click a hotspot to use it.`);
      }
    }
  }

  processHotspotInteraction(hotspotId, audioContext = null) {
    const hs = this.hotspots.find(h => h.id === hotspotId);
    if (!hs) return;

    if (hotspotId === 'window') {
      this.setDialogueMessage('The moon keeps its own time.');
    } else if (hotspotId === 'clock') {
      if (this.selectedItem === 'oil') {
        const res = this.puzzle.applyOilToClock();
        this.setDialogueMessage(res.message);
        if (res.success) this.selectedItem = null;
      } else if (this.selectedItem === 'key') {
        const res = this.puzzle.applyKeyToClock();
        this.setDialogueMessage(res.message);
        if (res.success) {
          this.selectedItem = null;
          playWorkshopChime(audioContext);
        }
      } else {
        const msg = this.puzzle.inspectClock();
        this.setDialogueMessage(msg);
      }
    } else if (hotspotId === 'musicBox') {
      if (this.selectedItem) {
        this.setDialogueMessage(`The item does not fit the music box.`);
        this.selectedItem = null;
      } else {
        const res = this.puzzle.openMusicBox(this.puzzle.clockWound);
        this.setDialogueMessage(res.message);
        if (res.success) {
          playWorkshopMelody(audioContext);
          this.state = 'win';
        }
      }
    }
  }

  resetGameSession() {
    this.state = 'play';
    this.puzzle.reset();
    this.selectedItem = null;
    this.setDialogueMessage('The workshop is warm and quiet once more.');
  }
}

function playWorkshopChime(ctx) {
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.5);
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 2.0);
  } catch (e) {}
}

function playWorkshopMelody(ctx) {
  if (!ctx) return;
  try {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + idx * 0.25;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.8);
    });
  } catch (e) {}
}
