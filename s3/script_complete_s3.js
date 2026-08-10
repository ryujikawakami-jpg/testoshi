// ============================================================
// コードリテラシーワークショップ Session 3 - JavaScript基礎
// 完成例 script.js（ハンズオン②〜⑤の完成形）
//
// ハンズオンを追いかけられなかった方は、このファイルを
// そのまま script.js として使ってOKです。
//
// ▼ 前提：HTML側に以下の追加が必要です（当日ハンズオンで実施）
//   1. </body> の直前に：<script src="script.js"></script>
//   2. 送信ボタンに type="button" を追加：
//      <button type="button" class="submit-btn">送信</button>
//   3. </form> の下に：<p id="form-message"></p>
//   4. </form> のさらに下（送信ボタンより後ろ！）に：
//      <button id="like-btn" type="button" class="submit-btn">❤️ いいね</button>
//      <span id="like-count">0</span>
//
// ※4のいいねボタンは必ず送信ボタンより「後ろ」に置いてください。
//   querySelector('.submit-btn') は最初の1つを取得するため、
//   前に置くとハンズオン④の動きがいいねボタンに付いてしまいます。
// ============================================================


// ============================================================
// ハンズオン②：接続確認
// Consoleに「動いた！」が出ればOK
// ============================================================
console.log('動いた！');


// ============================================================
// ハンズオン③：自分のサイトをJSで書き換える
// '好きな文言' は自由に変更してください
// ============================================================
document.querySelector('#site-title').textContent = '好きな文言';

// 余裕がある人向け：スタイルもJSから触れる
// document.querySelector('#site-title').style.color = 'red';


// ============================================================
// ハンズオン④：送信ボタンを動かす
// ①データ（btn / message）→ ③きっかけ（click）→ ②処理（textContent）
// ============================================================
const btn = document.querySelector('.submit-btn');
const message = document.querySelector('#form-message');

btn.addEventListener('click', () => {
  message.textContent = 'リアクションありがとうございます！';
});


// ============================================================
// ハンズオン⑤：❤️いいねカウンター＋if分岐
// 変数に持つ（let count）→ 更新する（count++）→ 画面に反映
// ============================================================
let count = 0;
const likeBtn = document.querySelector('#like-btn');
const likeCount = document.querySelector('#like-count');

likeBtn.addEventListener('click', () => {
  count++;
  likeCount.textContent = count;

  // 10回目だけお祝いメッセージ（11回目からまた数字に戻る）
  if (count === 10) {
    likeCount.textContent = '10いいね達成！ありがとうございます！';
  }
});


// ============================================================
// 発展（Slide 14で紹介・当日は書いていません）
// 配列からカードを自動生成する renderItems
// ------------------------------------------------------------
// 試したい人向けの手順：
//   1. index.html のカードを並べたい場所に次の1行を追加
//      <div id="item-list"></div>
//   2. 下のコードブロックを囲んでいるコメント記号
//      （1行だけの「スラッシュ＋アスタリスク」と「アスタリスク＋スラッシュ」の2行）
//      を削除して保存 → リロード
//   3. items の中身を自分の推しに書き換えてみる
// ============================================================
/*
const items = [
  { title: '推し①', description: '説明文をここに書く' },
  { title: '推し②', description: '説明文をここに書く' },
  { title: '推し③', description: '説明文をここに書く' },
];

const renderItems = (itemList) => {
  const container = document.querySelector('#item-list');
  container.innerHTML = '';
  itemList.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
      <h3 class="item-title">${item.title}</h3>
      <p class="item-description">${item.description}</p>
    `;
    container.appendChild(card);
  });
};

renderItems(items);
*/


// ============================================================
// さらに先の予告（S9・API基礎でこうなる。今日は眺めるだけ）
// データの取り方が変わっても、renderItems はそのまま使えます
// ------------------------------------------------------------
// fetch('https://api.example.com/items')
//   .then(res => res.json())
//   .then(data => renderItems(data));
// ============================================================
