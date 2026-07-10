// ========================================
// 六壬小助手算法 - 微信小程序版
// 遵循传统六壬小助手起课法：月上起日，日上起时
// ========================================

// 六宫数据
const LIUREN_PALACES = [
  {
    index: 0, name: '大安', jixiong: 'good', fortune: '大吉', color: '#4caf50',
    shortInterp: '平安吉祥，诸事顺利',
    fullInterp: '大安为吉象，主事体安稳，百事吉昌。凡谋为皆可成就，静守安康，不动则吉。',
    meaning: '大安属木，为青龙吉神，主百事吉昌，谋为皆就，静守安康。失物在屋，行人未动，病者无妨，求财可得。',
    poem: '大安事事昌，求谋在东方，失物去不远，宅舍保安康。行人身未动，病者主无妨，将军回田野，仔细更推详。',
    judgment: '吉。诸事安稳，静守则吉。失物在近处，行人未动身，问病无妨，求财东方有利。不宜妄动，待时而发。',
    advice: '此事安稳，无需多虑，静待时机，静守则吉。出行平安，谋事可成，失物在近处，病人无妨。'
  },
  {
    index: 1, name: '留连', jixiong: 'bad', fortune: '小凶', color: '#ffc107',
    shortInterp: '事情停滞，拖延纠缠',
    fullInterp: '留连为凶象，主事有牵连，迟滞不前。凡事拖延难决，难以速了，此时不可妄动。',
    meaning: '留连属水，为玄武勾陈，主事有阻滞，牵连难解。失物在远方，行人未归，病者缠绵，求财不利。',
    poem: '留连事难成，求谋日未明，官事凡宜缓，去者未回程。失物南方见，急讨方心称，更须防口舌，人口且平平。',
    judgment: '凶。事有拖延，难有进展。失物南方可寻，行人未归，问病缠绵，求财不利。不宜主动，防口舌是非。',
    advice: '此事暂时停滞，难有进展。不宜主动出击，宜静不宜动，防止被人牵连。等待时机好转再行动。'
  },
  {
    index: 2, name: '速喜', jixiong: 'good', fortune: '大吉', color: '#00f5ff',
    shortInterp: '立竿见影，喜事将至',
    fullInterp: '速喜为吉象，主喜事速至，消息立到。凡谋为皆快，即刻便有结果，失物可寻。',
    meaning: '速喜属火，为朱雀吉神，主喜事速至，消息即来。失物即刻可见，行人立至，问病即愈，求财速得。',
    poem: '速喜喜来临，求财向南行，失物申未午，逢人路上寻。官事有福德，病者无祸侵，田宅六畜吉，行人有信音。',
    judgment: '吉。喜事即刻到来，消息马上就到。失物速寻可得（申未午日时），行人有信，求财南方有利，病者无妨。',
    advice: '此事即刻有结果，喜事将至。失物速寻可得，求财即有，消息马上就到。赶紧行动，机不可失。'
  },
  {
    index: 3, name: '赤口', jixiong: 'bad', fortune: '大凶', color: '#f44336',
    shortInterp: '是非口舌，小人破财',
    fullInterp: '赤口为凶象，主是非口舌，小人侵害，破财之灾。凡事宜谨慎，防与人争执，防财物损失。',
    meaning: '赤口属金，为白虎凶神，主口舌是非，官讼破财。失物不见，行人有灾，病者加重，求财有失。',
    poem: '赤口主口舌，官非切宜防，失物速速讨，行人有惊慌。六畜多作怪，病者出西方，更须防咀咒，诚恐染瘟皇。',
    judgment: '大凶。口舌是非难免，官讼宜和解。失物难寻，行人有惊恐，问病危险（西方求医），求财不利，防小人暗算。',
    advice: '此事有小人作祟，是非口舌难免。谨防破财，不宜与人争执，不宜签约合伙，慎言慎行。'
  },
  {
    index: 4, name: '小吉', jixiong: 'good', fortune: '小吉', color: '#8bc34a',
    shortInterp: '吉祥顺利，待时有成',
    fullInterp: '小吉为吉象，主凡事吉利，小有成就。虽不是大吉大利，但谋事可成，需耐心等待。',
    meaning: '小吉属木，为六合吉神，主和合吉利，谋事可成。失物在坤方（西南），行人将至，病者祈福，求财有利。',
    poem: '小吉最吉昌，路上好商量，阴人来报喜，失物在坤方。行人即便至，交关甚是强，凡事皆和合，病者叩穹苍。',
    judgment: '吉。和合吉利，贵人相助。失物西南方可寻，行人即将到来，问病需祈福，凡事和合可成，合作有利。',
    advice: '此事吉利，虽需等待一段时间，但终有好结果。耐心等候，和合可成，求财有利，婚姻美满。'
  },
  {
    index: 5, name: '空亡', jixiong: 'bad', fortune: '大凶', color: '#9c27b0',
    shortInterp: '事情难成，可以断念',
    fullInterp: '空亡为大凶象，主事无实迹，所求不得，音信全无。凡事宜止，不宜强求，强求反受其害。',
    meaning: '空亡属土，为勾陈凶神，主事无实迹，所求不得。失物不见，行人无信，病者难愈，求财无得。',
    poem: '空亡事不长，阴人多乖张，求财无利益，行人有灾殃。失物寻不见，官事有刑伤，病人逢暗鬼，禳解保安康。',
    judgment: '大凶。诸事不利，所求难得。失物永不见，行人有灾殃，问病凶险（需祈禳），求财无利，官讼有刑伤。',
    advice: '此事难成，音信全无，可以断念。问了就要听，不要重复再观。该放弃时则放弃，另寻他路方为上策。'
  }
];

// 时辰数据
const SHICHEN_LIST = [
  { zhi: '子', name: '子时', time: '23:00-01:00' },
  { zhi: '丑', name: '丑时', time: '01:00-03:00' },
  { zhi: '寅', name: '寅时', time: '03:00-05:00' },
  { zhi: '卯', name: '卯时', time: '05:00-07:00' },
  { zhi: '辰', name: '辰时', time: '07:00-09:00' },
  { zhi: '巳', name: '巳时', time: '09:00-11:00' },
  { zhi: '午', name: '午时', time: '11:00-13:00' },
  { zhi: '未', name: '未时', time: '13:00-15:00' },
  { zhi: '申', name: '申时', time: '15:00-17:00' },
  { zhi: '酉', name: '酉时', time: '17:00-19:00' },
  { zhi: '戌', name: '戌时', time: '19:00-21:00' },
  { zhi: '亥', name: '亥时', time: '21:00-23:00' }
];

const SHICHEN_ZHI = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];

/**
 * 六壬小助手起课
 * @param {number} month - 农历月份（1-12）
 * @param {number} day - 农历日（1-30）
 * @param {number|string} shichen - 时辰地支字符串(如'子')
 */
function divinate(month, day, shichen) {
  var shichenIdx = 0;
  if (typeof shichen === 'string') {
    shichenIdx = SHICHEN_ZHI.indexOf(shichen);
    if (shichenIdx === -1) shichenIdx = 0;
  } else {
    shichenIdx = ((shichen % 12) + 12) % 12;
  }

  var m = parseInt(month) || 1;
  var d = parseInt(day) || 1;
  var monthPalace = (m - 1) % 6;
  var dayPalace = (monthPalace + d - 1) % 6;
  var hourPalace = (dayPalace + shichenIdx) % 6;

  return {
    monthPalace: monthPalace,
    dayPalace: dayPalace,
    hourPalace: hourPalace,
    monthPalaceName: LIUREN_PALACES[monthPalace].name,
    dayPalaceName: LIUREN_PALACES[dayPalace].name,
    hourPalaceName: LIUREN_PALACES[hourPalace].name,
    dayNum: d,
    hourNum: shichenIdx + 1,
    shichenIdx: shichenIdx,
    shichenZhi: SHICHEN_ZHI[shichenIdx],
    palace: LIUREN_PALACES[hourPalace]
  };
}

function getPalace(index) {
  var i = ((index % 6) + 6) % 6;
  return LIUREN_PALACES[i];
}

function getShichenIndex(zhi) {
  return SHICHEN_ZHI.indexOf(zhi);
}

module.exports = {
  LIUREN_PALACES: LIUREN_PALACES,
  SHICHEN_LIST: SHICHEN_LIST,
  SHICHEN_ZHI: SHICHEN_ZHI,
  divinate: divinate,
  getPalace: getPalace,
  getShichenIndex: getShichenIndex
};