'use strict';

const zhuyin = new Map(`
皮ㄆㄧˊ 星ㄒㄧㄥ 球ㄑㄧㄡˊ 觀ㄍㄨㄢ 測ㄘㄜˋ 站ㄓㄢˋ 回ㄏㄨㄟˊ 選ㄒㄩㄢˇ
題ㄊㄧˊ 收ㄕㄡ 到ㄉㄠˋ 神ㄕㄣˊ 秘ㄇㄧˋ 訊ㄒㄩㄣˋ 號ㄏㄠˋ 一ㄧ
個ㄍㄜˋ 任ㄖㄣˋ 務ㄨˋ 用ㄩㄥˋ 像ㄒㄧㄤˋ 素ㄙㄨˋ 還ㄏㄞˊ 原ㄩㄢˊ
影ㄧㄥˇ 找ㄓㄠˇ 出ㄔㄨ 上ㄕㄤˋ 的˙ㄉㄜ 密ㄇㄧˋ 擇ㄗㄜˊ 活ㄏㄨㄛˊ
動ㄉㄨㄥˋ 下ㄒㄧㄚˋ 工ㄍㄨㄥ 具ㄐㄩˋ 關ㄍㄨㄢ 閉ㄅㄧˋ 小ㄒㄧㄠˇ 愛ㄞˋ
心ㄒㄧㄣ 火ㄏㄨㄛˇ 箭ㄐㄧㄢˋ 花ㄏㄨㄚ 圖ㄊㄨˊ 案ㄢˋ 留ㄌㄧㄡˊ 白ㄅㄞˊ
橘ㄐㄩˊ 色ㄙㄜˋ 深ㄕㄣ 灰ㄏㄨㄟ 淺ㄑㄧㄢˇ 綠ㄌㄩˋ 黃ㄏㄨㄤˊ 紅ㄏㄨㄥˊ
藍ㄌㄢˊ 棕ㄗㄨㄥ 紫ㄗˇ 從ㄘㄨㄥˊ 方ㄈㄤ 格ㄍㄜˊ 開ㄎㄞ 始ㄕˇ
塗ㄊㄨˊ 雙ㄕㄨㄤ 兩ㄌㄧㄤˇ 種ㄓㄨㄥˇ 顏ㄧㄢˊ 解ㄐㄧㄝˇ 碼ㄇㄚˇ 分ㄈㄣ
辨ㄅㄧㄢˋ 和ㄏㄜˊ 三ㄙㄢ 剪ㄐㄧㄢˇ 認ㄖㄣˋ 前ㄑㄧㄢˊ 輪ㄌㄨㄣˊ 廓ㄎㄨㄛˋ
畫ㄏㄨㄚˋ 另ㄌㄧㄥˋ 半ㄅㄢˋ 顆ㄎㄜ 複ㄈㄨˋ 製ㄓˋ 太ㄊㄞˋ 空ㄎㄨㄥ
休ㄒㄧㄡ 息ㄒㄧˊ 對ㄉㄨㄟˋ 照ㄓㄠˋ 設ㄕㄜˋ 計ㄐㄧˋ 逐ㄓㄨˊ 馬ㄇㄚˇ
賽ㄙㄞˋ 克ㄎㄜˋ 室ㄕˋ 把ㄅㄚˇ 手ㄕㄡˇ 繪ㄏㄨㄟˋ 變ㄅㄧㄢˋ 成ㄔㄥˊ
是ㄕˋ 誰ㄕㄟˊ 子˙ㄗ 彩ㄘㄞˇ 配ㄆㄟˋ 檢ㄐㄧㄢˇ 查ㄔㄚˊ 答ㄉㄚˊ
了˙ㄌㄜ 再ㄗㄞˋ 試ㄕˋ 看ㄎㄢˋ 完ㄨㄢˊ 已ㄧˇ 教ㄐㄧㄠˋ 材ㄘㄞˊ
第ㄉㄧˋ 頁ㄧㄝˋ 數ㄕㄨˋ 字ㄗˋ 不ㄅㄨˋ 按ㄢˋ 左ㄗㄨㄛˇ 邊ㄅㄧㄢ
右ㄧㄡˋ 離ㄌㄧˊ 中ㄓㄨㄥ 線ㄒㄧㄢˋ 樣ㄧㄤˋ 遠ㄩㄢˇ 屋ㄨ 在ㄗㄞˋ
黑ㄏㄟ 先ㄒㄧㄢ 例ㄌㄧˋ 幫ㄅㄤ 面ㄇㄧㄢˋ 張ㄓㄤ 轉ㄓㄨㄢˇ 什ㄕㄣˊ
麼˙ㄇㄜ 點ㄉㄧㄢˇ 它ㄊㄚ 橡ㄒㄧㄤˋ 擦ㄘㄚ 你ㄋㄧˇ 作ㄗㄨㄛˋ 品ㄆㄧㄣˇ
有ㄧㄡˇ 要ㄧㄠˋ 改ㄍㄞˇ 粉ㄈㄣˇ 框ㄎㄨㄤ 錯ㄘㄨㄛˋ 這ㄓㄜˋ 可ㄎㄜˇ
以ㄧˇ 仔ㄗˇ 細ㄒㄧˋ 重ㄔㄨㄥˊ 清ㄑㄧㄥ 除ㄔㄨˊ 請ㄑㄧㄥˇ 取ㄑㄩˇ
消ㄒㄧㄠ 滿ㄇㄢˇ 都ㄉㄡ 正ㄓㄥˋ 確ㄑㄩㄝˋ 外ㄨㄞˋ 形ㄒㄧㄥˊ 組ㄗㄨˇ
六ㄌㄧㄡˋ 功ㄍㄨㄥ 新ㄒㄧㄣ 區ㄑㄩ 些ㄒㄧㄝ 次ㄘˋ 比ㄅㄧˇ 較ㄐㄧㄠˋ
哪ㄋㄚˇ 節ㄐㄧㄝˊ 失ㄕ 切ㄑㄧㄝ 換ㄏㄨㄢˋ 筆ㄅㄧˇ 列ㄌㄧㄝˋ
大ㄉㄚˋ 月ㄩㄝˋ 亮ㄌㄧㄤˋ 臉ㄌㄧㄢˇ 魚ㄩˊ 機ㄐㄧ 器ㄑㄧˋ 人ㄖㄣˊ
葉ㄧㄝˋ 樹ㄕㄨˋ 青ㄑㄧㄥ 蛙ㄨㄚ 風ㄈㄥ 箏ㄓㄥ 旗ㄑㄧˊ 窗ㄔㄨㄤ 戶ㄏㄨˋ 著˙ㄓㄜ
`.trim().split(/\s+/).map(([character,...sounds]) => [character,sounds.join('')]));

function pronunciation(characters, index) {
  const character = characters[index];
  const next = characters[index + 1];
  if (character === '還' && next === '原') return 'ㄏㄨㄢˊ';
  if (character === '一' && ['個','半','樣','次','對'].includes(next)) return 'ㄧˊ';
  if (character === '一' && ['張','些','關'].includes(next)) return 'ㄧˋ';
  return zhuyin.get(character);
}

function withZhuyin(text) {
  const fragment = document.createDocumentFragment();
  const characters = [...String(text)];
  let plain = '';
  characters.forEach((character,index) => {
    const reading = pronunciation(characters,index);
    if (!reading) {
      plain += character;
      return;
    }
    if (plain) {
      fragment.append(plain);
      plain = '';
    }
    const ruby = document.createElement('ruby');
    const base = document.createElement('span');
    base.textContent = character;
    const sound = document.createElement('rt');
    sound.setAttribute('aria-hidden','true');
    for (const symbol of reading) {
      const mark = document.createElement('span');
      mark.textContent = symbol;
      if ('ˊˇˋ'.includes(symbol)) mark.className = 'tone';
      if (symbol === '˙') mark.className = 'neutral-tone';
      sound.append(mark);
    }
    ruby.append(base,sound);
    fragment.append(ruby);
  });
  if (plain) fragment.append(plain);
  return fragment;
}

function setLessonText(element,text) {
  if (element.matches('button') && text) element.setAttribute('aria-label',text);
  element.replaceChildren(withZhuyin(text));
}

function annotatePageText() {
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const labels = [];
  while (walker.nextNode()) {
    if (/\p{Script=Han}/u.test(walker.currentNode.data)) labels.push(walker.currentNode);
  }
  labels.forEach(label => {
    if (label.parentElement.matches('button')) label.parentElement.setAttribute('aria-label',label.data.trim());
    label.replaceWith(withZhuyin(label.data));
  });
}

