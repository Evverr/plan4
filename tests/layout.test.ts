import { describe, expect, it } from 'vitest';
import { horizontalPanelRoom } from '../src/layout';

describe('horizontal panel overflow', () => {
  it('stays inside the free space between already visible panels', () => {
    const pop = { left: 850, top: 80, width: 140, height: 52 };
    const rightRail = { left: 900, top: 0, width: 100, height: 500 };
    expect(horizontalPanelRoom(pop, [rightRail], 1000)).toEqual({ left: 748, maxWidth: 876 });
  });

  it('ignores panels that do not cross the overflow row', () => {
    const pop = { left: 850, top: 80, width: 140, height: 52 };
    const panelBelow = { left: 900, top: 200, width: 100, height: 100 };
    expect(horizontalPanelRoom(pop, [panelBelow], 1000)).toEqual({ left: 848, maxWidth: 976 });
  });

  it('uses a neighbouring free segment instead of squeezing into a gap narrower than one control', () => {
    const pop = { left: 410, top: 80, width: 120, height: 52 };
    const panels = [
      { left: 300, top: 0, width: 150, height: 500 },
      { left: 490, top: 0, width: 150, height: 500 },
    ];
    expect(horizontalPanelRoom(pop, panels, 1000)).toEqual({ left: 652, maxWidth: 336 });
  });
});
