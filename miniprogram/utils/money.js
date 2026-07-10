// ========================================
// 六层象意算法 - 微信小程序版
// 三铜钱摇象，遵循倪海厦天纪约定
// ========================================

function throwCoins() {
  const c1 = Math.random() < 0.5 ? 0 : 1;
  const c2 = Math.random() < 0.5 ? 0 : 1;
  const c3 = Math.random() < 0.5 ? 0 : 1;
  const sum = (c1===0?2:3) + (c2===0?2:3) + (c3===0?2:3);
  let yaoVal, isChanging;
  if (sum === 6) { yaoVal = 0; isChanging = true; }
  else if (sum === 7) { yaoVal = 1; isChanging = false; }
  else if (sum === 8) { yaoVal = 0; isChanging = false; }
  else { yaoVal = 1; isChanging = true; }
  return { value: yaoVal, isChanging, sum, coins: [c1, c2, c3] };
}

function shakeGua() {
  const yaoResults = [];
  const yao = [];
  const changingYao = [];
  const coinSums = [];
  for (let i = 0; i < 6; i++) {
    const r = throwCoins();
    yaoResults.push(r);
    yao.push(r.value);
    changingYao.push(r.isChanging);
    coinSums.push(r.sum);
  }
  return { yaoResults, yao, changingYao, coinSums };
}

function getChangedYao(yao, changingYao) {
  const changedYao = [...yao];
  for (let i = 0; i < 6; i++) {
    if (changingYao[i]) changedYao[i] = 1 - changedYao[i];
  }
  return changedYao;
}

module.exports = { throwCoins, shakeGua, getChangedYao };
