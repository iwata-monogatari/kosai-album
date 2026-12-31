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

function photoGuide(photos) {
  const available = new Set(photos.map(p => p.id));
  const entries = [
    [
      "ndl-hamanako-kakome-fishing-1930",
      "昭和5年　浜名湖の天覧囲目網漁"
    ],
    [
      "ndl-washizu-pier-1930",
      "昭和5年　鷲津の桟橋に集まる人々"
    ],
    [
      "arai-fishing-huts-1935",
      "昭和10年　新居の海岸に並ぶ漁労小屋"
    ]
  ];
  const links = entries.filter(([id]) => available.has(id)).map(([id, label]) =>
    '<li><a style="display:block;padding:.55em 0;color:#174f56;text-decoration:underline;text-underline-offset:.2em" href="/photos/' + id + '/">' + label + '</a></li>'
  );
  if (links.length !== entries.length) return '';
  return `<section class="photo-guide" style="margin-top:1em;border-top:1px solid #cec8bb;padding-top:1em">
    <h4 style="font-size:1.08rem;margin:0">昭和初期の浜名湖、漁と船着き場の写真</h4>
    <ul style="margin:.35em 0 0;padding-left:1.25em">${links.join('')}</ul>
  </section>`;
}

// Share only the public feature URL, never the visitor's query or fragment.
function featurePair(photos) {
  const url = 'https://kosaialb.atawi.link/features/hamanako-waterfront/';
  const title = '湖西の浜名湖、鷲津の桟橋と新居の漁';
  const tweet = encodeURIComponent(title);
  const button = 'display:inline-flex;align-items:center;min-height:44px;padding:0 .9em;border-radius:6px;font-size:1rem;font-weight:600;text-decoration:none;';
  return `<aside class="feature-pair" style="margin:1.1rem 0;padding:1rem 0;border-block:1px solid #bdb6a7;line-height:1.7;overflow-wrap:anywhere;text-wrap:balance">
    <h3 style="font-size:1.15rem;margin:0">浜名湖の岸で、どんな仕事を見かけましたか？</h3>
    <p style="margin:.35em 0 .7em">昭和初期の囲目網漁や漁労小屋を写真でたどります。浜松側の弁天島には、どんな景色が広がっていたでしょう。</p>
    <div style="display:flex;gap:.6em;flex-wrap:wrap;align-items:center">
      <a href="/features/hamanako-waterfront/" style="${button}background:#174f56;color:white">${title}を見る</a>
      <a href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}" target="_blank" rel="noopener noreferrer" style="${button}background:#fff;border:1px solid #26704b;color:#185733">この特集をLINEで送る</a>
      <a href="https://twitter.com/intent/tweet?text=${tweet}&amp;url=${encodeURIComponent(url)}" target="_blank" rel="noopener noreferrer" style="${button}background:#fff;border:1px solid #777;color:#272727">Xで共有</a>
    </div>
    <a href="https://hamamatsualb.atawi.link/features/hamana-lake/" referrerpolicy="origin" style="display:inline-block;margin-top:.65rem;color:#174f56;text-decoration:underline;text-underline-offset:.2em">関連特集　弁天島駅と浜名湖の湖岸</a>
    ${photoGuide(photos)}
  </aside>`;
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
    ${current ? '' : featurePair(photos)}
    <p><a href="/creator/">写真館の作成者・大石浩之が遠州を記録する理由 →</a></p>
  </section>`;
}
