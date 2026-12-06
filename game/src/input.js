export function setupInput(canvas, world, getAudioContext) {
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    canvas.mousePos = { x, y };

    // Check hotspot hover
    canvas.hoveredHotspot = null;
    if (world.state === 'play') {
      for (const hs of world.hotspots) {
        if (hs.type === 'rect') {
          if (x >= hs.x - hs.w/2 && x <= hs.x + hs.w/2 && y >= hs.y - hs.h/2 && y <= hs.y + hs.h/2) {
            canvas.hoveredHotspot = hs.id;
            break;
          }
        } else {
          const dx = x - hs.x, dy = y - hs.y;
          if (dx * dx + dy * dy <= hs.r * hs.r) {
            canvas.hoveredHotspot = hs.id;
            break;
          }
        }
      }
    }
  });

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    const audioCtx = getAudioContext();

    if (world.state === 'title') {
      // Click to begin button
      const btnW = 300, btnH = 65;
      const bx = canvas.width / 2 - btnW / 2;
      const by = canvas.height / 2 + 45;
      if (x >= bx && x <= bx + btnW && y >= by && y <= by + btnH) {
        world.state = 'play';
        world.setDialogueMessage('The evening air is still. What shall we inspect first?');
      }
      return;
    }

    if (world.state === 'win') {
      // Play again button
      const btnW = 250, btnH = 60;
      const bx = canvas.width / 2 - btnW / 2;
      const by = canvas.height / 2 + 55;
      if (x >= bx && x <= bx + btnW && y >= by && y <= by + btnH) {
        world.resetGameSession();
      }
      return;
    }

    if (world.state === 'play') {
      // Check inventory clicks
      const barY = canvas.height - 135;
      const invX = 900, invY = barY + 15;
      world.inventory.forEach((item, idx) => {
        const slotX = invX + 18 + idx * 160;
        const slotY = invY + 32;
        if (x >= slotX && x <= slotX + 140 && y >= slotY && y <= slotY + 62) {
          world.selectInventoryItem(item.id);
        }
      });

      // Check hotspot clicks
      if (canvas.hoveredHotspot) {
        world.processHotspotInteraction(canvas.hoveredHotspot, audioCtx);
      }
    }
  });
}
