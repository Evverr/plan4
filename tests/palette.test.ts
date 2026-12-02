import { describe, expect, it } from 'vitest';
import { DEFAULTS, FILLS, INK_COLORS, MARK_COLORS, STROKE_COLORS, TEXT_COLORS } from '../src/model/types';
import { MIND_PALETTE } from '../src/model/mind';
import { PAGE_COLORS, pageColor } from '../src/shelf/Page';
import { folderColor } from '../src/shelf/Folder';
import { CARD_COLORS, FOLDER_COLORS } from '../src/shelf/boards';
import * as boardGrid from '../src/labs/boardGrid';

const keys = ['graphite', 'gray', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink'];
const light = ['#B5B5B5', '#DBDBDB', '#FACCC4', '#FCE2C6', '#FFEEC3', '#D6F5D7', '#D1FAF8', '#C6E4FE', '#D6CAFD', '#FAC8EE'];
const strong = ['#212121', '#787878', '#E0572E', '#F2A14F', '#F9CE56', '#7FD07B', '#77D5CC', '#55ACFB', '#7E5CF9', '#E85FBE'];

const values = (colors: Record<string, string>, names = keys) => names.map((name) => colors[name]);

describe('canvas palette', () => {
  it('uses the same ten ordered light and strong pairs in every canvas colour control', () => {
    expect(values(FILLS)).toEqual(light);
    expect(values(MARK_COLORS)).toEqual(light);
    expect(values(STROKE_COLORS)).toEqual(strong);
    expect(values(TEXT_COLORS)).toEqual(strong);
    expect(MIND_PALETTE).toEqual(strong);
  });

  it('gives pen and marker two rows plus the temporary light colour above the custom picker', () => {
    const lightInk = keys.map((key) => INK_COLORS[`light-${key}`]);
    const strongInk = ['ink', ...keys.slice(1)].map((key) => INK_COLORS[key]);
    expect(lightInk).toEqual(light);
    expect(INK_COLORS['light-extra']).toBe('#EFEFEF');
    expect(strongInk).toEqual(strong);
  });

  it('applies the new palette to the colours assigned to newly created figures', () => {
    expect(FILLS[DEFAULTS.rect.color!]).toBe('#C6E4FE');
    expect(FILLS[DEFAULTS.ellipse.color!]).toBe('#D6F5D7');
    expect(FILLS[DEFAULTS.polygon.color!]).toBe('#D6CAFD');
    expect(FILLS[DEFAULTS.sticky.color!]).toBe('#FFEEC3');
  });

  it('uses the same light palette for board cards and strong palette for folders', () => {
    expect(PAGE_COLORS).toEqual(keys.map((key, i) => [key, light[i]]));
    expect(FOLDER_COLORS.map(({ color }) => color)).toEqual(strong);
    expect(CARD_COLORS).toEqual([...light].reverse());
  });

  it('shows previously saved shelf colours through their matching new palette colours', () => {
    expect(pageColor('#FFE27A')).toBe('#FFEEC3');
    expect(pageColor('#A6D4FF')).toBe('#C6E4FE');
    expect(folderColor('#E6A72D')).toBe('#F9CE56');
    expect(folderColor('#4786D4')).toBe('#55ACFB');
  });

  it('makes the dots background quieter in both themes', () => {
    const opacity = (boardGrid as typeof boardGrid & { gridDotsOpacity?: (dark: boolean) => number }).gridDotsOpacity;
    expect(opacity).toBeTypeOf('function');
    expect(opacity!(false)).toBe(0.1);
    expect(opacity!(true)).toBe(0.07);
  });
});
