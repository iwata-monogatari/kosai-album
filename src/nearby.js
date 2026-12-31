// Only editorial links. Never copy photo text, query strings or visitor IDs into the URL.
const routes = [
  [/浜名湖|浜名大橋|今切口|新居海釣/, '浜名湖の対岸へ', 'https://hamamatsualb.atawi.link/features/hamana-lake/', '浜松側の浜名湖と弁天島'],
  [/新所原駅|天浜線|二俣線/, '天浜線の駅をたどる', 'https://morimachialb.atawi.link/exhibits/tenhama-stations/', '天浜線でつながる森町の駅'],
  [/鷲津駅|新居町駅/, '東海道線の駅前を見比べる', 'https://hamamatsualb.atawi.link/features/hamamatsu-station/', '浜松駅の駅舎と駅前'],
  [/新居宿|白須賀宿|新居関所/, '東海道の宿場町をたどる', 'https://fukuroialb.atawi.link/features/tokaido-fukuroi-juku/', '同じ東海道の袋井宿']
];

export function nearby(photo, showCreator) {
  if (/空中|航空|空撮|上空|空から|ドローン|aerial/i.test([photo.id, photo.type, photo.title, photo.theme, photo.collection, photo.caption].join(' '))) return '';
  const subject = [photo.title, photo.place].join(' ');
  const match = routes.find(([pattern]) => pattern.test(subject));
  if (!match) return '';
  const [, topic, url, title] = match;
  return `<aside class="nearby-album" style="margin:1.25rem 0;padding:.8rem 1rem;border-left:3px solid #907247;background:#f7f4ed;color:#352f26;line-height:1.75;overflow-wrap:anywhere">
    <small>${topic}</small><br><a href="${url}" referrerpolicy="origin" data-track-click="album_neighbor" style="color:#174f56;font-weight:600;text-decoration:underline;text-underline-offset:.2em">${title}を<span style="white-space:nowrap">見る ↗</span></a>
    ${showCreator ? '<div style="margin-top:.55rem;font-size:.92em"><a href="/creator/">この写真館を作った大石浩之<span style="white-space:nowrap">について →</span></a></div>' : ''}
  </aside>`;
}
