// Select from the live catalogue so withdrawn photos disappear from this feature.
const picks = [
  {
    "id": "washizu-2014-02",
    "label": "駅前広場から見る鷲津駅（2014年）",
    "thumb": "/archive/washizu-2014-02-480.webp"
  },
  {
    "id": "color-wm-31577936",
    "label": "新幹線の車窓から見た浜名湖（2014年）",
    "thumb": "/archive/color-wm-31577936-480.webp"
  },
  {
    "id": "color-wm-63998728",
    "label": "水辺のトラックと浜名大橋（2017年）",
    "thumb": "/archive/color-wm-63998728-480.webp"
  }
];
export const isWalkPhoto = photo => picks.some(p => p.id === photo.id);
export function colorSelection(photos) {
  const available = new Set(photos.map(p => p.id));
  return picks.filter(p => available.has(p.id));
}

export function colorWalk(photos, current) {
  if (current && !isWalkPhoto(current)) return '';
  const cards = colorSelection(photos).map(p => {
    const label = '<img loading="lazy" style="display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:contain;background:#e7e3db;margin:0 0 6px" src="' + p.thumb + '" alt="">' + p.label;
    return current?.id === p.id ? '<span aria-current="page">' + label + '（表示中）</span>' : '<a href="/photos/' + p.id + '/">' + label + ' →</a>';
  });
  if (!cards.length) return '';
  return `<section class="color-walk" style="max-width:1080px;margin:28px auto;padding:16px 4%;background:#f5f2eb;color:#302c27;text-align:left">
    <h2 style="font-size:1.28rem;line-height:1.5;margin:0 0 8px">${cards.length === picks.length ? 'カラー写真でたどる湖西の鷲津駅と車窓からの浜名湖' : '町のカラー写真'}</h2>
    ${cards.length === picks.length ? '<p>駅前広場、車窓を流れる湖面、岸から見た橋。浜名湖のそばを走る風景を集めました。</p>' : ''}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(205px,100%),1fr));gap:16px;margin:14px 0">${cards.join('')}</div>
    <p><a href="/creator/">写真館の作成者・大石浩之が遠州を記録する理由 →</a></p>
  </section>`;
}
