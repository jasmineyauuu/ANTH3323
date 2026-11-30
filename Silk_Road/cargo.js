const cargoFiles = [
  {title:'絲路與航海', label:'絲綢卷', art:'silk', sites:['HK01','HK08'], intro:'絲綢卷是海上絲綢之路的主題插圖。這份檔案從屯門的交通記載和赤鱲角的外來陶瓷入手，帶你看香港有哪些海上聯繫的證據。'},
  {title:'瓷片的旅程', label:'青瓷碗', art:'porcelain', sites:['HK11','HK08'], intro:'把兩處陶瓷發現並排閱讀，看看窰口歸屬與出土位置如何幫我們追查物品的移動。'},
  {title:'海底留下的線索', label:'船錨碇石', art:'anchor', sites:['HK12'], intro:'一塊石製構件如何幫助船隻停泊？從糧船灣的水下發現讀懂木石錨。'},
  {title:'海岸上的窰火', label:'窰燒陶罐', art:'jar', sites:['HK02','HK03','HK10'], intro:'比較屯門與南丫島的窰業遺存，看看考古材料如何反映沿海的生產活動。'},
  {title:'出海前的祈願', label:'紀年刻石', art:'stone', sites:['HK13'], intro:'從大廟灣的紀年刻石出發，讀出官富場、南北佛堂與沿海信仰的聯繫。'},
  {title:'住在海邊的人', label:'陶片檔案匣', art:'crate', sites:['HK04','HK05','HK06','HK07','HK09'], intro:'從陶器、民居和墓葬線索，認識海岸上的地方生活。'}
];

const cargoIllustrations = {
  silk: '<path d="M48 74 Q81 50 145 58 L171 120 Q109 109 70 131Z" fill="#a3463c" stroke="#6c302b" stroke-width="2"/><path d="M58 79 Q100 62 147 68 M64 91 Q100 74 151 79 M67 111 Q112 91 162 99" fill="none" stroke="#dfa76f" stroke-width="3"/><path d="M49 75 Q61 49 80 62 L96 117 Q78 108 70 131Z" fill="#c96452"/><ellipse cx="73" cy="124" rx="17" ry="8" transform="rotate(-29 73 124)" fill="#782f30" stroke="#e3a168" stroke-width="3"/><path d="M106 60l24 57m-17-58 25 59" stroke="#ebc47e" stroke-width="2"/>',
  porcelain: '<path d="M31 75Q48 125 91 126h32q45-7 60-51" fill="#6f9d8b" stroke="#c4d1aa" stroke-width="2"/><path d="M87 126l3 8h34l4-8" fill="#4e7568"/><ellipse cx="107" cy="75" rx="76" ry="18" fill="#b8c6a0" stroke="#e0d4ac" stroke-width="2"/><ellipse cx="107" cy="75" rx="64" ry="11" fill="#5f8778"/><path d="M47 94q62 27 120 0m-108 14q49 19 94 0" fill="none" stroke="#c3cc9e" opacity=".75"/>',
  anchor: '<path d="M101 39l12-2 14 83-8 13-8-13Z" fill="#a67a4f" stroke="#e2b77e"/><path d="M57 106l63 27 50-42-3 17-45 34-59-21Z" fill="#99744c" stroke="#d8ad72"/><path d="M32 89l142-24 12 10-145 31Z" fill="#a5a69a" stroke="#d8c9aa" stroke-width="2"/><path d="M102 77l7 16m2-18 7 16" stroke="#57584c" stroke-width="3"/>',
  jar: '<path d="M87 47h40l-4 21c60 30 49 73-15 73S34 98 91 68Z" fill="#ad633c" stroke="#e5aa69" stroke-width="2"/><ellipse cx="107" cy="47" rx="23" ry="7" fill="#663a2a" stroke="#e4a76a" stroke-width="3"/><path d="M80 75Q54 65 58 92m74-17q24-10 21 17M64 97q44 19 87 0m-90 14q47 20 93 0" fill="none" stroke="#e4a66a" stroke-width="3"/>',
  stone: '<path d="M46 131l10-65 34-26 48 1 33 31 9 59Z" fill="#a5a390" stroke="#d8c8a4" stroke-width="2"/><path d="M58 118l12-50 31-16 34 4 27 22 7 39Z" fill="#868877"/><text x="108" y="95" fill="#efe1bd" font-family="serif" font-size="18" text-anchor="middle">甲 戌</text><path d="M68 107l81 3" stroke="#c6b898"/>',
  crate: '<path d="M42 84l23-18h105l-23 18Z" fill="#b88753"/><path d="M148 84l22-18v52l-22 20Z" fill="#80532f"/><path d="M42 84h106v54H42Z" fill="#9e653c" stroke="#d3a373"/><path d="M48 101h94m-94 16h94M58 86v48m73-48v48" stroke="#cf9d60" stroke-width="4"/><path d="M92 57l23-9 14 16-22 18-17-10Z" fill="#a5b9a4" stroke="#decca6" stroke-width="2"/>'
};

function cargoArt(key) {
  return '<svg viewBox="0 0 215 150" aria-hidden="true" focusable="false"><ellipse cx="108" cy="140" rx="80" ry="8" fill="#170e0b" opacity=".38"/>' + cargoIllustrations[key] + '</svg>';
}

function openCargoFile(file, index) {
  const entries = file.sites.map(id => SITES.find(site => site.id === id));
  const records = entries.map(site => `<article class="cargo-record"><div class="cargo-record-meta">${site.id} · ${site.date}</div><h3>${site.name}</h3><p>${site.finding}</p><details><summary>展開解說與來源</summary><p>${site.meaning}</p><p>${site.limit}</p>${sourceLinks(site)}</details><button class="secondary" data-cargo-map="${site.id}">在海圖定位 ↗</button></article>`).join('');
  openModal(`<div class="cargo-file-header"><div class="eyebrow">貨艙檔案 / 0${index + 1}</div><h2>${file.title}</h2><p>${file.intro}</p></div><div class="cargo-records">${records}</div>`);
  $$('[data-cargo-map]').forEach(button => {
    button.onclick = () => {
      $('#modal').close();
      viewOnMap(button.dataset.cargoMap);
      if (innerWidth < 900) $('#detail').scrollIntoView({block:'start'});
    };
  });
}

$('#cargoShelf').innerHTML = cargoFiles.map((file, index) => `
  <button class="cargo-object" data-cargo-file="${index}">
    <span class="cargo-number">0${index + 1}</span>
    <span class="cargo-art">${cargoArt(file.art)}</span>
    <span class="cargo-tag"><small>${file.label}</small><strong>${file.title}</strong><span aria-hidden="true">↗</span></span>
  </button>
`).join('');
$$('[data-cargo-file]').forEach(button => {
  button.onclick = () => {
    const index = Number(button.dataset.cargoFile);
    openCargoFile(cargoFiles[index], index);
  };
});
