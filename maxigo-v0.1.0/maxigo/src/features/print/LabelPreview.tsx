import { useEffect, useRef } from 'react';
import type { Template, Values } from '../../core/types';
import { renderLabel } from './render';

export function LabelPreview({ t, v, guides = false }: { t: Template; v: Values; guides?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let alive = true;
    renderLabel(t, v, 12, guides).then(c => { if (alive) { c.style.width = '100%'; c.style.height = 'auto'; c.style.display = 'block'; ref.current?.replaceChildren(c); } });
    return () => { alive = false; };
  }, [t, v, guides]);
  return (
    <figure className="tag">
      <div className="ruler" aria-hidden />
      <div ref={ref} />
      <figcaption>{t.roll.width_mm} x {t.roll.height_mm} mm</figcaption>
    </figure>
  );
}
