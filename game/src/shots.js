export function applyShotQuery(world, searchParams) {
  const shot = searchParams.get('shot');
  const seedParam = searchParams.get('seed');
  if (seedParam) {
    const s = parseInt(seedParam, 10);
    if (!isNaN(s)) world.rng.seed = s;
  }

  if (shot === 'start') {
    world.state = 'title';
    world.puzzle.clockOiled = false;
    world.puzzle.clockWound = false;
    world.puzzle.musicBoxOpen = false;
    world.selectedItem = null;
    world.setDialogueMessage('Ah, another quiet evening in the workshop. The clocks await.');
  } else if (shot === 'play') {
    world.state = 'play';
    world.puzzle.clockOiled = true;
    world.puzzle.clockWound = false;
    world.puzzle.musicBoxOpen = false;
    world.selectedItem = 'key';
    world.setDialogueMessage('The gears turn smoothly with oil, waiting for the key.');
  } else if (shot === 'end') {
    world.state = 'win';
    world.puzzle.clockOiled = true;
    world.puzzle.clockWound = true;
    world.puzzle.clockAnimation = 1.0;
    world.puzzle.musicBoxOpen = true;
    world.puzzle.musicBoxLight = 1.0;
    world.selectedItem = null;
    world.setDialogueMessage('The attic sings again. A sweet, timeless melody fills the air.');
  }
}
