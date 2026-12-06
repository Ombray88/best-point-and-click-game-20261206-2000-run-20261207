import { CONFIG } from './config.js';
import { paintClock, paintMusicBox, paintCharacterMarlow, paintGear } from './paint.js';

export function render(ctx, world, mousePos, hoveredHotspot) {
  const { width, height, colors } = CONFIG;

  // 1. Background gradient (dusk attic) with deep warm lamp glow & cool moonlight pool
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#14121c');
  bgGrad.addColorStop(0.6, '#281a12');
  bgGrad.addColorStop(1, '#0d0806');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Warm lamp glow gradient from workbench
  const lampGlow = ctx.createRadialGradient(450, 450, 50, 450, 450, 500);
  lampGlow.addColorStop(0, 'rgba(255, 170, 70, 0.15)');
  lampGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(0, 0, width, height);

  // Wooden ceiling beams with rich shading
  ctx.fillStyle = '#1c0f08';
  ctx.fillRect(0, 0, width, 65);
  ctx.fillStyle = '#3d2414';
  ctx.fillRect(0, 60, width, 5);
  ctx.fillStyle = '#140a04';
  ctx.fillRect(180, 0, 45, 65);
  ctx.fillRect(580, 0, 55, 65);
  ctx.fillRect(980, 0, 50, 65);

  // 2. Round Window (Moonlight) & cool floor pool
  const wx = 980, wy = 190, wr = 85;
  ctx.save();
  ctx.beginPath();
  ctx.arc(wx, wy, wr + 10, 0, Math.PI * 2);
  ctx.fillStyle = '#111822';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#22140a';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(wx, wy, wr, 0, Math.PI * 2);
  const skyGrad = ctx.createRadialGradient(wx - 20, wy - 20, 10, wx, wy, wr);
  skyGrad.addColorStop(0, '#2e486b');
  skyGrad.addColorStop(1, '#111d2e');
  ctx.fillStyle = skyGrad;
  ctx.fill();

  // Moon
  ctx.beginPath();
  ctx.arc(wx - 25, wy - 25, 26, 0, Math.PI * 2);
  ctx.fillStyle = colors.windowMoon;
  ctx.fill();

  // Window pane crossbars
  ctx.strokeStyle = '#1d120a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(wx - wr, wy); ctx.lineTo(wx + wr, wy);
  ctx.moveTo(wx, wy - wr); ctx.lineTo(wx, wy + wr);
  ctx.stroke();
  ctx.restore();

  // Moonlight pool on floor
  const floorPool = ctx.createRadialGradient(900, 750, 20, 900, 750, 300);
  floorPool.addColorStop(0, 'rgba(180, 210, 240, 0.12)');
  floorPool.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = floorPool;
  ctx.fillRect(600, 550, 680, 250);

  // Shelves & background gears
  ctx.fillStyle = '#1d1008';
  ctx.fillRect(100, 260, 450, 22);
  ctx.fillRect(120, 230, 120, 30);
  ctx.fillRect(300, 210, 180, 50);

  // Painted shelf trinkets (gear silhouettes)
  ctx.fillStyle = '#7a6448';
  paintGear(ctx, 160, 235, 18, 6, world.time * 0.2);
  paintGear(ctx, 340, 200, 22, 8, -world.time * 0.3);
  paintGear(ctx, 420, 195, 15, 5, world.time * 0.4);

  // 3. Workbench
  ctx.fillStyle = '#3d2514';
  ctx.fillRect(350, 500, 420, 180);
  ctx.fillStyle = '#52331c';
  ctx.fillRect(340, 480, 440, 25);
  ctx.fillStyle = '#26150a';
  ctx.fillRect(380, 680, 40, 90);
  ctx.fillRect(700, 680, 40, 90);

  // 4. Character: Marlow the Clockmaker
  paintCharacterMarlow(ctx, 220, 420, world.time);

  // 5. Brass Mantel Clock (Hotspot 1)
  const clockHs = world.hotspots.find(h => h.id === 'clock');
  paintClock(ctx, clockHs.x, clockHs.y, world.puzzle.clockOiled, world.puzzle.clockWound, world.puzzle.clockAnimation, world.time);

  // 6. Dusty Music Box (Hotspot 2)
  const mbHs = world.hotspots.find(h => h.id === 'musicBox');
  paintMusicBox(ctx, mbHs.x, mbHs.y, world.puzzle.musicBoxOpen, world.puzzle.musicBoxLight, world.time);

  // Dust Motes with soft glow
  for (const m of world.dustMotes) {
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 242, 210, ${m.alpha})`;
    ctx.fill();
  }

  // Subtle Vignette Overlay for depth
  const vignette = ctx.createRadialGradient(width/2, height/2, 400, width/2, height/2, 750);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // Hotspot Glow Rings, Tiny Category Icons, & Crisp Hover Labels
  for (const hs of world.hotspots) {
    const isHovered = hoveredHotspot === hs.id;
    const pulse = 0.5 + 0.5 * Math.sin(world.time * 5);

    ctx.save();
    if (hs.type === 'rect') {
      ctx.beginPath();
      ctx.rect(hs.x - hs.w/2, hs.y - hs.h/2, hs.w, hs.h);
    } else {
      ctx.beginPath();
      ctx.arc(hs.x, hs.y, hs.r, 0, Math.PI * 2);
    }

    if (isHovered) {
      ctx.strokeStyle = colors.brassBright;
      ctx.lineWidth = 4;
      ctx.shadowColor = colors.brassBright;
      ctx.shadowBlur = 15;
      ctx.stroke();
    } else {
      ctx.strokeStyle = `rgba(212, 175, 55, ${0.4 + 0.5 * pulse})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();

    // Small icon above hotspot
    ctx.save();
    ctx.fillStyle = colors.brass;
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    let iconSymbol = '⚙';
    if (hs.id === 'musicBox') iconSymbol = '♫';
    if (hs.id === 'window') iconSymbol = '☽';
    const iconX = hs.x;
    const iconY = hs.type === 'circle' ? hs.y - hs.r - 18 : hs.y - hs.h/2 - 18;
    ctx.fillText(iconSymbol, iconX, iconY);
    ctx.restore();

    if (isHovered) {
      ctx.save();
      ctx.font = 'bold 16px system-ui, sans-serif';
      const tw = ctx.measureText(hs.name).width;
      const hx = hs.x;
      const hy = iconY - 14;

      ctx.fillStyle = 'rgba(12, 8, 6, 0.92)';
      ctx.fillRect(hx - tw/2 - 12, hy - 22, tw + 24, 30);
      ctx.strokeStyle = colors.brass;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(hx - tw/2 - 12, hy - 22, tw + 24, 30);

      ctx.fillStyle = colors.brassBright;
      ctx.textAlign = 'center';
      ctx.fillText(hs.name, hx, hy - 3);
      ctx.restore();
    }
  }

  // Crisp UI: Dialogue Bar & Inventory Strip
  renderUIOverlay(ctx, world);

  // Title Screen Overlay
  if (world.state === 'title') {
    ctx.save();
    ctx.fillStyle = 'rgba(10, 7, 5, 0.88)';
    ctx.fillRect(0, 0, width, height);

    ctx.textAlign = 'center';
    ctx.fillStyle = colors.brassBright;
    ctx.font = 'bold 58px system-ui, sans-serif';
    ctx.shadowColor = colors.brass;
    ctx.shadowBlur = 25;
    ctx.fillText("The Clockmaker's Attic", width / 2, height / 2 - 80);

    ctx.font = '22px system-ui, sans-serif';
    ctx.fillStyle = colors.textDim;
    ctx.shadowBlur = 0;
    ctx.fillText("An original point-and-click adventure in a warm dusk workshop", width / 2, height / 2 - 25);

    const btnW = 300, btnH = 65;
    const bx = width / 2 - btnW / 2;
    const by = height / 2 + 45;

    ctx.fillStyle = 'rgba(72, 44, 26, 0.95)';
    ctx.fillRect(bx, by, btnW, btnH);
    ctx.strokeStyle = colors.brass;
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, btnW, btnH);

    ctx.fillStyle = colors.brassBright;
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText("Click to Begin", width / 2, by + 41);
    ctx.restore();
  }

  // Win Screen Overlay
  if (world.state === 'win') {
    ctx.save();
    ctx.fillStyle = 'rgba(10, 8, 6, 0.85)';
    ctx.fillRect(0, 0, width, height);

    ctx.textAlign = 'center';
    ctx.fillStyle = colors.goldLight;
    ctx.font = 'bold 56px system-ui, sans-serif';
    ctx.shadowColor = colors.goldLight;
    ctx.shadowBlur = 30;
    ctx.fillText("The attic sings again.", width / 2, height / 2 - 60);

    ctx.font = '22px system-ui, sans-serif';
    ctx.fillStyle = colors.textLight;
    ctx.shadowBlur = 0;
    ctx.fillText("Golden melody fills the workshop as time ticks in perfect harmony.", width / 2, height / 2 - 10);

    const btnW = 250, btnH = 60;
    const bx = width / 2 - btnW / 2;
    const by = height / 2 + 55;

    ctx.fillStyle = 'rgba(80, 50, 20, 0.95)';
    ctx.fillRect(bx, by, btnW, btnH);
    ctx.strokeStyle = colors.goldLight;
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, btnW, btnH);

    ctx.fillStyle = colors.goldLight;
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.fillText("Play Again", width / 2, by + 39);
    ctx.restore();
  }
}

function renderUIOverlay(ctx, world) {
  const { width, height, colors } = CONFIG;
  ctx.save();

  const barY = height - 135;
  ctx.fillStyle = colors.uiBg;
  ctx.fillRect(0, barY, width, 135);
  ctx.strokeStyle = colors.uiBorder;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, barY); ctx.lineTo(width, barY);
  ctx.stroke();

  // Marlow Portrait Box
  ctx.fillStyle = '#22150b';
  ctx.fillRect(30, barY + 15, 95, 105);
  ctx.strokeStyle = colors.brass;
  ctx.lineWidth = 2;
  ctx.strokeRect(30, barY + 15, 95, 105);

  paintCharacterMarlow(ctx, 77.5, barY + 32, 0);

  // Dialogue Speaker & Text
  ctx.fillStyle = colors.brassBright;
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(world.dialogue.speaker, 150, barY + 38);

  ctx.fillStyle = colors.textLight;
  ctx.font = '19px system-ui, sans-serif';
  wrapTextCrisp(ctx, world.dialogue.text, 150, barY + 68, 680, 25);

  // Hint line
  ctx.fillStyle = colors.textDim;
  ctx.font = 'italic 14px system-ui, sans-serif';
  ctx.fillText(world.hint, 150, barY + 115);

  // Inventory Strip (Right side)
  const invX = 900, invY = barY + 15;
  ctx.fillStyle = 'rgba(25, 16, 10, 0.92)';
  ctx.fillRect(invX, invY, 350, 105);
  ctx.strokeStyle = colors.uiBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(invX, invY, 350, 105);

  ctx.fillStyle = colors.brass;
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.fillText("INVENTORY", invX + 18, invY + 24);

  world.inventory.forEach((item, idx) => {
    const slotX = invX + 18 + idx * 160;
    const slotY = invY + 32;
    const isSelected = world.selectedItem === item.id;

    ctx.fillStyle = isSelected ? '#5c3e1e' : '#1d120a';
    ctx.fillRect(slotX, slotY, 140, 62);
    ctx.strokeStyle = isSelected ? colors.brassBright : '#422c18';
    ctx.lineWidth = isSelected ? 3 : 1;
    ctx.strokeRect(slotX, slotY, 140, 62);

    ctx.save();
    if (item.id === 'oil') {
      ctx.fillStyle = colors.brass;
      ctx.fillRect(slotX + 15, slotY + 20, 32, 24);
      ctx.beginPath();
      ctx.moveTo(slotX + 47, slotY + 24);
      ctx.lineTo(slotX + 66, slotY + 10);
      ctx.lineTo(slotX + 61, slotY + 15);
      ctx.closePath();
      ctx.fill();
    } else if (item.id === 'key') {
      ctx.strokeStyle = colors.brassBright;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(slotX + 32, slotY + 31, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillRect(slotX + 41, slotY + 28, 22, 6);
      ctx.fillRect(slotX + 53, slotY + 23, 6, 15);
    }
    ctx.restore();

    ctx.fillStyle = colors.textLight;
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.fillText(item.name, slotX + 72, slotY + 38);

    ctx.fillStyle = colors.textDim;
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(item.id === 'oil' ? 'Lubricant' : 'Ornate', slotX + 72, slotY + 54);
  });

  ctx.restore();
}

function wrapTextCrisp(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let curY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, curY);
      line = words[n] + ' ';
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, curY);
}
