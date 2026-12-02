import plus from './assets/page-plus.svg';
import { PanelIcon } from '../ui/PanelIcon';
import { LIGHT_COLORS, LIGHT_SWATCHES } from '../model/types';

/** Old saved card corners take the matching colour from the unified light palette without rewriting storage. */
const LEGACY_PAGE_COLORS: Record<string, string> = {
  '#E2E4E9': LIGHT_COLORS.gray, '#C4C8D0': LIGHT_COLORS.graphite,
  '#FFE27A': LIGHT_COLORS.yellow, '#FFBC78': LIGHT_COLORS.orange,
  '#FFA8C8': LIGHT_COLORS.pink, '#CDBBFF': LIGHT_COLORS.purple,
  '#A6D4FF': LIGHT_COLORS.blue, '#B0E6A6': LIGHT_COLORS.green,
};
export const PAGE_COLORS: Array<[string, string]> = [...LIGHT_SWATCHES];
export const PAGE_COLOR_NAMES: Record<string, string> = {
  graphite: 'Графитовый', gray: 'Серый', red: 'Красный', orange: 'Оранжевый', yellow: 'Жёлтый',
  green: 'Зелёный', teal: 'Бирюзовый', blue: 'Синий', purple: 'Фиолетовый', pink: 'Розовый',
};
export const pageColor = (color?: string): string => {
  if (!color) return LIGHT_COLORS.gray;
  const upper = color.toUpperCase();
  return LIGHT_COLORS[color] ?? LEGACY_PAGE_COLORS[upper] ?? (/^#[\da-f]{6}$/i.test(color) ? color : LIGHT_COLORS.gray);
};

/** Figma Org / Page. The preview stays live; its coloured corner and White layer retain their geometry. */
export function PagePreview({ color, thumb }: { color?: string; thumb: string | null }) {
  return <span className="page-preview" style={{ '--page-color': pageColor(color) } as React.CSSProperties} aria-hidden="true">
    <span className="page-corner" />
    <span className="page-white" />
    {thumb
      ? <span className="page-thumbnail"><img src={thumb} alt="" draggable={false} /></span>
      : <span className="page-paper" />}
  </span>;
}

export function PagePlaceholder({ action }: { action?: 'trash' | 'delete' }) {
  return <span className="page-placeholder" aria-hidden="true">
    <span className="page-placeholder-base">
      <span data-active={!action}>Новая доска</span>
      <span data-active={action === 'trash'}>В корзину</span>
      <span data-active={action === 'delete'}>Удалить навсегда</span>
    </span>
    <img className={`page-placeholder-plus ${!action ? 'visible' : ''}`} src={plus} alt="" draggable={false} />
    <PanelIcon name="trashcan" className={`page-placeholder-action ${action === 'trash' ? 'visible' : ''}`} />
    <PanelIcon name="cross" className={`page-placeholder-action ${action === 'delete' ? 'visible' : ''}`} />
  </span>;
}
