/**
 * puzzle.js - Puzzle state machine and transition functions for The Clockmaker's Attic.
 * Handles the interaction chain: oiling clock -> winding clock -> opening music box.
 */

export class PuzzleState {
  constructor() {
    this.clockOiled = false;
    this.clockWound = false;
    this.clockAnimation = 0;
    this.musicBoxOpen = false;
    this.musicBoxLight = 0;
  }

  reset() {
    this.clockOiled = false;
    this.clockWound = false;
    this.clockAnimation = 0;
    this.musicBoxOpen = false;
    this.musicBoxLight = 0;
  }

  applyOilToClock() {
    if (!this.clockOiled) {
      this.clockOiled = true;
      return { success: true, message: 'The gears drink the oil and turn freely.' };
    }
    return { success: false, message: 'The clock is already well-oiled.' };
  }

  applyKeyToClock() {
    if (!this.clockOiled) {
      return { success: false, message: 'The mechanism is too stiff. It needs oil first.' };
    }
    if (!this.clockWound) {
      this.clockWound = true;
      return { success: true, message: 'Marlow winds the brass clock. The hands spin to midnight!' };
    }
    return { success: false, message: 'The clock is fully wound and chiming happily.' };
  }

  inspectClock() {
    if (!this.clockOiled) {
      return 'An ornate brass clock. Its gears are dry and still.';
    }
    if (!this.clockWound) {
      return 'The oiled gears wait for a key to wind them.';
    }
    return 'Tick-tock, tick-tock. Midnight forever.';
  }

  openMusicBox(isClockWound) {
    if (!isClockWound) {
      return { success: false, message: 'The music box is latched shut. Something must awaken the workshop first.' };
    }
    if (!this.musicBoxOpen) {
      this.musicBoxOpen = true;
      return { success: true, message: 'The attic sings again. A sweet, timeless melody fills the air.' };
    }
    return { success: false, message: 'The music box is open, playing its gentle melody.' };
  }

  update(dt) {
    if (this.clockWound && this.clockAnimation < 1) {
      this.clockAnimation += dt * 0.8;
      if (this.clockAnimation > 1) this.clockAnimation = 1;
    }
    if (this.musicBoxOpen && this.musicBoxLight < 1) {
      this.musicBoxLight += dt * 1.5;
      if (this.musicBoxLight > 1) this.musicBoxLight = 1;
    }
  }
}
