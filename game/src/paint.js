import { CONFIG } from './config.js';

/**
 * paint.js - Reusable painting and drawing helper functions for the attic scene.
 */

export function paintGear(ctx, x, y, radius, teeth, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const r1 = radius;
    const r2 = radius + 5;
    const x1 = Math.cos(a) * r1, y1 = Math.sin(a) * r1;
    const x2 = Math.cos(a2) * r2, y2 = Math.sin(a2) * r2;
    if (i === 0) ctx.moveTo(x1, y1);
    else ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.closePath();
  ctx.fillStyle = CONFIG.colors.brass;
  ctx.fill();
  ctx.strokeStyle = '#4a3215';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center axle hole
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.35, 0, Math.PI * 2);
  ctx.fillStyle = '#150c07';
  ctx.fill();
  ctx.restore();
}

export function paintCharacterMarlow(ctx, x, y, time) {
  ctx.save();
  // Body (Coat) with layered shading
  ctx.fillStyle = '#1e2430';
  ctx.beginPath();
  ctx.moveTo(x - 38, y + 150);
  ctx.lineTo(x - 48, y + 45);
  ctx.lineTo(x + 48, y + 45);
  ctx.lineTo(x + 38, y + 150);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = CONFIG.colors.characterCoat;
  ctx.beginPath();
  ctx.moveTo(x - 32, y + 150);
  ctx.lineTo(x - 42, y + 50);
  ctx.lineTo(x + 42, y + 50);
  ctx.lineTo(x + 32, y + 150);
  ctx.closePath();
  ctx.fill();

  // Leather Apron & Pocket with tiny tools
  ctx.fillStyle = CONFIG.colors.characterApron;
  ctx.beginPath();
  ctx.rect(x - 26, y + 55, 52, 90);
  ctx.fill();
  ctx.strokeStyle = '#7a6c4c';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Apron pocket
  ctx.fillStyle = '#b0a480';
  ctx.fillRect(x - 16, y + 105, 32, 28);
  ctx.strokeStyle = '#6e6242';
  ctx.strokeRect(x - 16, y + 105, 32, 28);
  // Pocket tools (screwdriver / tweezers handle)
  ctx.fillStyle = CONFIG.colors.brass;
  ctx.fillRect(x - 8, y + 92, 4, 16);
  ctx.fillRect(x + 4, y + 95, 4, 13);

  // Head / Face
  ctx.fillStyle = CONFIG.colors.characterSkin;
  ctx.beginPath();
  ctx.arc(x, y + 22, 22, 0, Math.PI * 2);
  ctx.fill();

  // White beard & hair
  ctx.fillStyle = '#f5f5f0';
  ctx.beginPath();
  ctx.arc(x, y + 30, 16, 0, Math.PI);
  ctx.fill();

  // Spectacles with gleaming glass
  ctx.strokeStyle = CONFIG.colors.brassBright;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x - 7, y + 20, 7, 0, Math.PI * 2);
  ctx.arc(x + 7, y + 20, 7, 0, Math.PI * 2);
  ctx.moveTo(x - 14, y + 20); ctx.lineTo(x - 7, y + 20);
  ctx.stroke();

  // Glint on spectacles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.beginPath();
  ctx.arc(x - 9, y + 18, 2, 0, Math.PI * 2);
  ctx.arc(x + 5, y + 18, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function paintClock(ctx, x, y, isOiled, isWound, animationProgress, time) {
  ctx.save();
  const w = 115, h = 175;
  // Wooden cabinet with rich beveling
  ctx.fillStyle = '#2b180d';
  ctx.fillRect(x - w/2, y - h/2, w, h);
  ctx.strokeStyle = '#52331c';
  ctx.lineWidth = 4;
  ctx.strokeRect(x - w/2, y - h/2, w, h);
  ctx.fillStyle = '#3a2213';
  ctx.fillRect(x - w/2 + 6, y - h/2 + 6, w - 12, h - 12);

  // Ornate dial face
  ctx.beginPath();
  ctx.arc(x, y - 25, 40, 0, Math.PI * 2);
  ctx.fillStyle = '#f8f2e2';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = CONFIG.colors.brass;
  ctx.stroke();

  // Clock hands
  ctx.save();
  ctx.translate(x, y - 25);
  const handAngle = isWound ? (-Math.PI / 2 + animationProgress * Math.PI * 2) : (time * 0.1);
  ctx.rotate(handAngle);
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(0, -25);
  ctx.stroke();
  ctx.restore();

  // Gears compartment below dial
  if (isOiled) {
    paintGear(ctx, x - 18, y + 38, 14, 6, time * 2.5);
    paintGear(ctx, x + 16, y + 48, 16, 8, -time * 3);
  } else {
    ctx.fillStyle = '#140c06';
    ctx.fillRect(x - 35, y + 18, 70, 55);
    ctx.fillStyle = '#66503c';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("DRY GEARS", x, y + 50);
  }
  ctx.restore();
}

export function paintMusicBox(ctx, x, y, isOpen, lightAmount, time) {
  ctx.save();
  const w = 95, h = 70;
  ctx.fillStyle = isOpen ? '#4a2f19' : '#331e0f';
  ctx.fillRect(x - w/2, y - h/2, w, h);
  ctx.strokeStyle = CONFIG.colors.brass;
  ctx.lineWidth = 2;
  ctx.strokeRect(x - w/2, y - h/2, w, h);

  if (isOpen) {
    // Golden light spilling out in soft radial bloom
    const glow = ctx.createRadialGradient(x, y - h/2, 5, x, y - h/2, 80);
    glow.addColorStop(0, 'rgba(255, 238, 130, 0.95)');
    glow.addColorStop(0.5, 'rgba(255, 190, 60, 0.4)');
    glow.addColorStop(1, 'rgba(255, 140, 20, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - h/2, 80, 0, Math.PI, true);
    ctx.fill();

    // Spinning golden cylinder mechanism inside
    ctx.fillStyle = CONFIG.colors.brassBright;
    ctx.fillRect(x - 28, y - 18, 56, 22);
    paintGear(ctx, x - 12, y - 7, 8, 5, time * 5);
    paintGear(ctx, x + 12, y - 7, 8, 5, -time * 5);
  } else {
    // Closed lid division & ornate brass clasp
    ctx.strokeStyle = '#1a0e06';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - w/2 + 6, y - h/2 + 12);
    ctx.lineTo(x + w/2 - 6, y - h/2 + 12);
    ctx.stroke();

    ctx.fillStyle = CONFIG.colors.brass;
    ctx.fillRect(x - 7, y - h/2 + 7, 14, 11);
  }
  ctx.restore();
}
