const STORY_ROLES = {
  sailor: {
    title: '海風帶我到此', subtitle: '水手視角', npc: '船員 · 阿澄', icon: '⚓',
    brief: '你與船員阿澄抵達香港一帶海域，從停泊線索、沿海聚落與信仰場所讀懂這片海岸。',
    recommended: ['HK12', 'HK01', 'HK13', 'HK07', 'HK04'],
    opening: [
      ['阿澄', '海風帶我到此', '到岸了。收好纜繩，先看看這片海岸。你想知道船為甚麼在這裡停，還是想認識住在岸上的人？'],
      ['你', '先認識這一站', '我想知道，船到了這裡以後，可以往哪些地方去？'],
      ['阿澄', '從三條線索開始', '海底留下過一件碇石，屯門的文獻說到海路與防守，大廟灣則留下沿海信仰的線索。你可以自己選一處先看。'],
      ['阿澄', '把海圖攤開吧', '我把幾個地點圈進手記。每到一處，我先陪你聊幾句，再把那裡的考古檔案交給你。想走哪邊，由你決定。']
    ]
  },
  merchant: {
    title: '一件貨的來與去', subtitle: '行商視角', npc: '同行商人 · 林掌櫃', icon: '▱',
    brief: '你帶著貨單拜訪林掌櫃，調查貨物從哪裡生產、如何流通，以及海口管理留下哪些記載。',
    recommended: ['HK02', 'HK03', 'HK10', 'HK08', 'HK11', 'HK01'],
    opening: [
      ['林掌櫃', '一件貨的來與去', '帶了甚麼好貨來？青瓷、陶罐，還是想先打聽窰場？做買賣，得先認識貨物背後的人和地方。'],
      ['你', '拿出你的貨單', '我想弄清楚，哪裡有生產活動，貨物怎樣流通，又該去哪裡了解報關和管理？'],
      ['林掌櫃', '先查貨，再查路', '小欖、龍鼓灘和蘆鬚城有生產線索。聖山和深灣村的陶瓷可以追查外地來源。你可以先查一件貨，或先訪一處窰址。'],
      ['林掌櫃', '報關這一項，留個問號', '你問到的報關，要另查制度和文獻。現有香港地點資料裡，我們先從屯門的海口管理記載入手；具體報關地點，檔案還未能確定。'],
      ['林掌櫃', '海圖就在桌上', '攤開海圖，看看你想先去哪裡。每個地點都有自己的年代和材料，讀完再判斷它跟這件貨有甚麼關係。']
    ]
  }
};

let activeRole = null;
let sceneLines = [];
let sceneIndex = 0;
let sceneCompletion = null;
let visitedStops = new Set();
let currentStop = null;

function beginJourney(role) {
  activeRole = role;
  visitedStops = new Set();
  currentStop = null;
  const definition = STORY_ROLES[role];
  showNarrative(definition.opening, () => showJourneyMap());
}

function showNarrative(lines, onComplete) {
  sceneLines = lines;
  sceneIndex = 0;
  sceneCompletion = onComplete;
  page('narrative');
  renderNarrative();
  window.scrollTo({top: 0, behavior: 'auto'});
}

function renderNarrative() {
  const definition = STORY_ROLES[activeRole];
  const [speaker, heading, text] = sceneLines[sceneIndex];
  $('#storyChapter').textContent = definition.subtitle + ' / ' + (currentStop ? currentStop.name : '開場');
  const isSailor = activeRole === 'sailor';
  $('#npcPanel').innerHTML = '<div class="npc-avatar ' + activeRole + '">' +
    '<div class="npc-hat"></div><div class="npc-face"><span class="npc-eyes">⌒　⌒</span><span class="npc-smile">◡</span></div><div class="npc-coat"><span>' + definition.icon + '</span></div>' +
    '</div><h2>' + definition.npc + '</h2><p>' + (isSailor ? '「海路長，慢慢看。」' : '「一件貨，也有一段來路。」') + '</p>';
  $('#storySpeaker').textContent = speaker === '你' ? '你' : definition.npc;
  $('#storyHeading').textContent = heading;
  $('#storyText').textContent = text;
  $('#storyChoices').innerHTML = '';
  $('#storyBack').disabled = sceneIndex === 0;
  $('#storyProgress').textContent = (sceneIndex + 1) + ' / ' + sceneLines.length;
  $('#storyNext').textContent = sceneIndex === sceneLines.length - 1 ? (currentStop ? '打開地點詳細介紹' : '攤開海圖，自由探索') : '繼續對話';
}

function showJourneyMap() {
  page('atlas');
  const definition = STORY_ROLES[activeRole];
  $('#journeyBar').hidden = false;
  $('#journeyBar').innerHTML = '<div><span>' + definition.subtitle + ' · ' + definition.npc + '</span><h2>' + definition.title + '</h2><p>' + definition.brief + '</p></div>' +
    '<div class="journey-actions"><span>已閱讀 ' + visitedStops.size + ' 個地點</span><button id="changeRole">換一個視角</button></div>' +
    '<div class="journey-stops"><span>同伴建議</span>' + definition.recommended.map(id => {
      const site = SITES.find(entry => entry.id === id);
      return '<button data-journey-stop="' + id + '">' + (visitedStops.has(id) ? '✓ ' : '') + site.name + '</button>';
    }).join('') + '</div><p class="journey-note">可點選全部地圖標記。各地點年代請見檔案；同伴建議為閱讀路徑。</p>';
  $$('[data-journey-stop]').forEach(button => {
    button.onclick = () => window.openJourneyStop(button.dataset.journeyStop);
  });
  $('#changeRole').onclick = () => page('roles');
  window.scrollTo({top: 0, behavior: 'auto'});
}

function stopDialogue(site) {
  const speaker = activeRole === 'sailor' ? '阿澄' : '林掌櫃';
  let observation;
  let question;
  if (activeRole === 'sailor') {
    observation = site.id === 'HK12' ? '這件碇石曾是木石船錨的組件。把它和船舶停泊放在一起想，海底的石頭就多了一層意思。' :
      site.cat.includes('belief') ? '出海的人有自己的祈願。這裡的刻石，把沿海場所和人物記載連在一起。' :
      site.type === '文獻地點' ? '屯門的文獻把這裡與廣州海路、海口防守聯繫起來。看看記載，再回頭看這個位置。' :
      '船上的故事，也與岸上的生活有關。這裡留下的材料，可以讓我們多認識一群人、一種活動。';
    question = '這些線索，能告訴我們船隻在這一帶做過甚麼？';
  } else {
    observation = site.cat.includes('production') ? '你問貨從哪裡來，就從生產的痕跡讀起。先看窰爐、窰具和器物，再追查產品去了哪裡。' :
      site.cat.includes('exchange') ? '這裡的陶瓷能追查來源。產地、出土地和器物上的文字，每一項都值得仔細看。' :
      site.type === '文獻地點' ? '你想查報關，我們先讀海口管理的記載。這份資料能談交通與防守，具體的報關位置仍要另查。' :
      '交易也發生在人們生活的地方。讀讀這裡的材料，再想想它能為生產或流通補充甚麼。';
    question = '這裡的材料，能幫我們弄清楚生產、流通或管理的哪一部分？';
  }
  return [
    [speaker, site.name, '到這一站了。檔案記錄的年代是「' + site.date + '」。' + observation],
    ['你', '帶著問題看材料', question],
    [speaker, '翻開這一站的檔案', '接下來看看發現內容、歷史解釋與來源。' + site.limit]
  ];
}

window.openJourneyStop = function(id) {
  if (!activeRole) return false;
  const site = SITES.find(entry => entry.id === id);
  if (!site) return false;
  currentStop = site;
  showNarrative(stopDialogue(site), () => {
    visitedStops.add(site.id);
    showJourneyMap();
    viewOnMap(site.id);
    if (innerWidth < 900) $('#detail').scrollIntoView({block:'start', behavior:'smooth'});
    currentStop = null;
  });
  return true;
};

$$('[data-role]').forEach(button => {
  button.onclick = () => beginJourney(button.dataset.role);
});
$('#storyBack').onclick = () => {
  if (sceneIndex > 0) {
    sceneIndex--;
    renderNarrative();
  }
};
$('#storyNext').onclick = () => {
  if (sceneIndex < sceneLines.length - 1) {
    sceneIndex++;
    renderNarrative();
  } else {
    sceneCompletion();
  }
};
$('#switchFromStory').onclick = () => page('roles');
