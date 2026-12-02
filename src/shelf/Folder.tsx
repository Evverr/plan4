import shade from './assets/folder-shade.svg';
import frontEffect from './assets/folder-front-effect.svg';
import placeholder from './assets/folder-placeholder.svg';
import plus from './assets/folder-plus.svg';
import { STRONG_COLORS } from '../model/types';

// Keep saved folder colours; display every earlier palette through the new contrasting one.
const LEGACY_COLORS: Record<string, string> = {
  '#FF6767': STRONG_COLORS.red, '#E15959': STRONG_COLORS.red,
  '#3C9A72': STRONG_COLORS.green, '#5B6271': STRONG_COLORS.gray, '#B38B5D': STRONG_COLORS.orange,
  '#4A7FC1': STRONG_COLORS.blue, '#E0A93A': STRONG_COLORS.yellow, '#8A68C4': STRONG_COLORS.purple, '#D46A8A': STRONG_COLORS.pink,
  '#4786D4': STRONG_COLORS.blue, '#DE587F': STRONG_COLORS.red, '#E6A72D': STRONG_COLORS.yellow,
  '#8666BD': STRONG_COLORS.purple, '#3D9A72': STRONG_COLORS.green, '#686F7E': STRONG_COLORS.gray,
  '#BC8A4F': STRONG_COLORS.orange, '#F05D5D': STRONG_COLORS.red,
};
export const folderColor = (color: string): string => LEGACY_COLORS[color.toUpperCase()] ?? color;

/** Figma Org / Folder: separate back, animated sheets and front, with a dynamic colour and title. */
export function Folder({ color, sheets, count }: { color: string; sheets: (string | null)[]; count: string }) {
  return (
    <span className="fd" style={{ '--folder': folderColor(color) } as React.CSSProperties}>
      <span className="fd-back" />
      <img className="fd-shade" src={shade} alt="" draggable={false} />
      <span className="fd-sheets">
        {(sheets.length ? sheets.slice(0, 3) : [null, null, null]).map((url, i) => (
          <span key={i} className="fd-sheet">{url && <img src={url} alt="" draggable={false} />}</span>
        ))}
      </span>
      <span className="fd-front"><img className="fd-front-effect" src={frontEffect} alt="" draggable={false} /><span className="fd-count">{count}</span></span>
    </span>
  );
}

export function FolderPlaceholder() {
  return <span className="fd fd-new" aria-hidden="true">
    <img className="fd-placeholder" src={placeholder} alt="" draggable={false} />
    <img className="fd-plus" src={plus} alt="" draggable={false} />
    <span className="fd-new-label">Новая папка</span>
  </span>;
}
