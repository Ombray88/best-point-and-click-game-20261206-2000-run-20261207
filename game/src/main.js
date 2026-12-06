import { World } from './world.js';
import { render } from './render.js';
import { setupInput } from './input.js';
import { applyShotQuery } from './shots.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

const world = new World(1);
canvas.mousePos = { x: 0, y: 0 };
canvas.hoveredHotspot = null;

// Handle URL query parameters for deterministic screenshots
const params = new URLSearchParams(window.location.search);
applyShotQuery(world, params);

setupInput(canvas, world, getAudioContext);

let lastTime = performance.now();
function gameLoop(now) {
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  world.updateWorldSimulation(Math.min(dt, 0.1));
  render(ctx, world, canvas.mousePos, canvas.hoveredHotspot);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
