// ========================================
// 农历转换库 - 微信小程序版
// 支持公历转农历，1900-2100年
// 迁移自 Web 版 lunar.js
// ========================================

// 农历数据 1900-2100
const lunarInfo = [
  0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,
  0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,
  0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,
  0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,
  0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,
  0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,
  0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05260,0x0f263,0x0d950,0x05b57,0x056a0,
  0x096d0,0x04dd5,0x04ad0,0x0a4d0,0x0d4d4,0x0d250,0x0d558,0x0b540,0x0b6a0,0x195a6,
  0x095b0,0x049b0,0x0a974,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0af46,0x0ab60,0x09570,
  0x04af5,0x04970,0x064b0,0x074a3,0x0ea50,0x06b58,0x055c0,0x0ab60,0x096d5,0x092e0,
  0x0c960,0x0d954,0x0d4a0,0x0da50,0x07552,0x056a0,0x0abb7,0x025d0,0x092d0,0x0cab5,
  0x0a950,0x0b4a0,0x0baa4,0x0ad50,0x055d9,0x04ba0,0x0a5b0,0x15176,0x052b0,0x0a930,
  0x07954,0x06aa0,0x0ad50,0x05b52,0x04b60,0x0a6e6,0x0a4e0,0x0d260,0x0ea65,0x0d530,
  0x05aa0,0x076a3,0x096d0,0x04afb,0x04ad0,0x0a4d0,0x1d0b6,0x0d250,0x0d520,0x0dd45,
  0x0b5a0,0x056d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0aa50,0x1b255,0x06d20,0x0ada0,
  0x14b63,0x09370,0x049f8,0x04970,0x064b0,0x168a6,0x0ea50,0x06b20,0x1a6c4,0x0aae0,
  0x0a2e0,0x0d2e3,0x0c960,0x0d557,0x0d4a0,0x0da50,0x05d55,0x056a0,0x0a6d0,0x055d4,
  0x052d0,0x0a9b8,0x0a950,0x0b4a0,0x0b6a6,0x0ad50,0x055a0,0x0aba4,0x0a5b0,0x052b0,
  0x0b273,0x06930,0x07337,0x06aa0,0x0ad50,0x14b55,0x04b60,0x0a570,0x054e4,0x0d160,
  0x0e968,0x0d520,0x0daa0,0x16aa6,0x056d0,0x04ae0,0x0a9d4,0x0a2d0,0x0d150,0x0f252,
  0x0d520
];

// 天干
const Gan = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
// 地支
const Zhi = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
// 生肖
const Animals = ['鼠','牛','虎','兔','龙','蛇','马','羊','猴','鸡','狗','猪'];
// 农历月份
const nStr1 = ['日','一','二','三','四','五','六','七','八','九','十'];
const nStr2 = ['初','十','廿','卅'];
const monthName = ['正','二','三','四','五','六','七','八','九','十','冬','腊'];

// 时辰对应表：地支 -> 起始小时
const shiChenHour = {
  '子': 23, '丑': 1, '寅': 3, '卯': 5, '辰': 7, '巳': 9,
  '午': 11, '未': 13, '申': 15, '酉': 17, '戌': 19, '亥': 21
};

// 二十四节气。干支历月以节令（立春、惊蛰、清明...）为月界。
const SolarTerms = [
  '小寒','大寒','立春','雨水','惊蛰','春分','清明','谷雨',
  '立夏','小满','芒种','夏至','小暑','大暑','立秋','处暑',
  '白露','秋分','寒露','霜降','立冬','小雪','大雪','冬至'
];

const solarTermInfo = [
  0, 21208, 42467, 63836, 85337, 107014, 128867, 150921,
  173149, 195551, 218072, 240693, 263343, 285989, 308563, 331033,
  353350, 375494, 397447, 419210, 440795, 462224, 483532, 504758
];

const jieTermIndexes = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];
const jieMonthZhi = ['丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子'];
const monthOrderFromYin = {
  '寅': 1, '卯': 2, '辰': 3, '巳': 4, '午': 5, '未': 6,
  '申': 7, '酉': 8, '戌': 9, '亥': 10, '子': 11, '丑': 12
};

const buildStars = ['建', '除', '满', '平', '定', '执', '破', '危', '成', '收', '开', '闭'];
const dayGodNames = ['青龙', '明堂', '天刑', '朱雀', '金匮', '天德', '白虎', '玉堂', '天牢', '玄武', '司命', '勾陈'];
const yellowGods = { '青龙': true, '明堂': true, '金匮': true, '天德': true, '玉堂': true, '司命': true };

// 返回农历年总天数
function lYearDays(y) {
  let sum = 348;
  for (let i = 0x8000; i > 0x8; i >>= 1) {
    sum += (lunarInfo[y-1900] & i) ? 1 : 0;
  }
  return sum + leapDays(y);
}

// 返回闰月天数
function leapDays(y) {
  if (leapMonth(y)) {
    return (lunarInfo[y-1900] & 0x10000) ? 30 : 29;
  }
  return 0;
}

// 返回闰月月份，无闰月返回0
function leapMonth(y) {
  return lunarInfo[y-1900] & 0xf;
}

// 返回农历某月天数
function monthDays(y, m) {
  return (lunarInfo[y-1900] & (0x10000 >> m)) ? 30 : 29;
}

// 判断闰年（公历）
function isLeapYear(y) {
  return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
}

// 公历转农历
function solar2lunar(y, m, d) {
  if (y < 1900 || y > 2100) return null;
  
  const objDate = new Date(y, m-1, d);
  let offset = Math.floor((objDate - new Date(1900, 0, 31)) / 86400000);
  
  let i, temp = 0;
  let lunarYear, lunarMonth, lunarDay, isLeap = false;
  
  for (i = 1900; i < 2101 && offset > 0; i++) {
    temp = lYearDays(i);
    offset -= temp;
  }
  if (offset < 0) { offset += temp; i--; }
  lunarYear = i;
  
  const leap = leapMonth(i);
  for (i = 1; i < 13 && offset > 0; i++) {
    if (leap > 0 && i === (leap+1) && !isLeap) {
      --i; isLeap = true; temp = leapDays(lunarYear);
    } else {
      temp = monthDays(lunarYear, i);
    }
    if (isLeap && i === (leap+1)) isLeap = false;
    offset -= temp;
  }
  if (offset === 0 && leap > 0 && i === leap+1) {
    if (isLeap) { isLeap = false; }
    else { isLeap = true; --i; }
  }
  if (offset < 0) { offset += temp; --i; }
  lunarMonth = i;
  lunarDay = offset + 1;
  
  // 天干地支年
  const ganZhiYear = Gan[(lunarYear - 4) % 10] + Zhi[(lunarYear - 4) % 12];
  const animal = Animals[(lunarYear - 4) % 12];
  
  // 农历月份名称
  const monthStr = (isLeap ? '闰' : '') + monthName[lunarMonth-1] + '月';
  
  // 农历日期名称
  let dayStr;
  if (lunarDay === 10) dayStr = '初十';
  else if (lunarDay === 20) dayStr = '二十';
  else if (lunarDay === 30) dayStr = '三十';
  else dayStr = nStr2[Math.floor(lunarDay/10)] + nStr1[lunarDay%10];
  
  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    isLeap: isLeap,
    yearGanZhi: ganZhiYear,
    animal: animal,
    monthStr: monthStr,
    dayStr: dayStr
  };
}

// 农历转公历，isLeap=true 表示闰月。
function lunar2solar(y, m, d, isLeap) {
  if (y < 1900 || y > 2100) return null;
  const leap = leapMonth(y);
  const monthLength = lunarMonthDays(y, m, !!isLeap);
  if (m < 1 || m > 12 || d < 1 || d > monthLength) return null;
  if (isLeap && leap !== m) return null;

  let offset = 0;
  for (let year = 1900; year < y; year++) {
    offset += lYearDays(year);
  }
  for (let month = 1; month < m; month++) {
    offset += monthDays(y, month);
    if (leap === month) offset += leapDays(y);
  }
  if (isLeap) offset += monthDays(y, m);
  offset += d - 1;

  const solarDate = new Date(1900, 0, 31);
  solarDate.setDate(solarDate.getDate() + offset);
  return {
    year: solarDate.getFullYear(),
    month: solarDate.getMonth() + 1,
    day: solarDate.getDate()
  };
}

function toComparableTime(date) {
  return date.getTime();
}

function getSolarTermDate(y, index) {
  if (y < 1900 || y > 2100 || index < 0 || index >= 24) return null;
  const utcTime = Date.UTC(1900, 0, 6, 2, 5) +
    31556925974.7 * (y - 1900) +
    solarTermInfo[index] * 60000;
  const beijingDate = new Date(utcTime + 8 * 60 * 60 * 1000);
  return {
    year: beijingDate.getUTCFullYear(),
    month: beijingDate.getUTCMonth() + 1,
    day: beijingDate.getUTCDate(),
    hour: beijingDate.getUTCHours(),
    minute: beijingDate.getUTCMinutes(),
    name: SolarTerms[index],
    index: index,
    time: new Date(
      beijingDate.getUTCFullYear(),
      beijingDate.getUTCMonth(),
      beijingDate.getUTCDate(),
      beijingDate.getUTCHours(),
      beijingDate.getUTCMinutes()
    )
  };
}

function getSolarTermRange(date) {
  const currentDate = date || new Date();
  const y = currentDate.getFullYear();
  let terms = [];
  for (let year = y - 1; year <= y + 1; year++) {
    for (let i = 0; i < 24; i++) {
      const term = getSolarTermDate(year, i);
      if (term) terms.push(term);
    }
  }
  terms.sort(function(a, b) { return toComparableTime(a.time) - toComparableTime(b.time); });

  let current = terms[0];
  let next = terms[1];
  for (let i = 0; i < terms.length; i++) {
    if (toComparableTime(terms[i].time) <= toComparableTime(currentDate)) {
      current = terms[i];
      next = terms[i + 1] || terms[0];
    }
  }
  return { current: current, next: next };
}

function getGanZhiDay(date) {
  const d = date || new Date();
  const base = new Date(1900, 0, 31);
  const offset = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - base) / 86400000);
  const index = ((offset + 40) % 60 + 60) % 60;
  return Gan[index % 10] + Zhi[index % 12];
}

function getLiChunDate(y) {
  return getSolarTermDate(y, 2);
}

function getGanZhiYearInfo(date) {
  const d = date || new Date();
  const liChun = getLiChunDate(d.getFullYear());
  let gzYear = d.getFullYear();
  if (liChun && toComparableTime(d) < toComparableTime(liChun.time)) gzYear -= 1;
  const ganIndex = ((gzYear - 4) % 10 + 10) % 10;
  const zhiIndex = ((gzYear - 4) % 12 + 12) % 12;
  return {
    year: gzYear,
    gan: Gan[ganIndex],
    zhi: Zhi[zhiIndex],
    ganIndex: ganIndex,
    zhiIndex: zhiIndex,
    ganZhi: Gan[ganIndex] + Zhi[zhiIndex]
  };
}

function getJieMonthInfo(date) {
  const d = date || new Date();
  const y = d.getFullYear();
  const starts = [];
  for (let year = y - 1; year <= y + 1; year++) {
    for (let i = 0; i < jieTermIndexes.length; i++) {
      const termIndex = jieTermIndexes[i];
      const term = getSolarTermDate(year, termIndex);
      if (!term) continue;
      starts.push({
        term: term,
        monthZhi: jieMonthZhi[i],
        termIndex: termIndex
      });
    }
  }
  starts.sort(function(a, b) { return toComparableTime(a.term.time) - toComparableTime(b.term.time); });

  let start = starts[0];
  for (let i = 0; i < starts.length; i++) {
    if (toComparableTime(starts[i].term.time) <= toComparableTime(d)) start = starts[i];
  }

  let yearForMonthGan = getGanZhiYearInfo(d).year;
  const yearGanIndex = ((yearForMonthGan - 4) % 10 + 10) % 10;
  const firstMonthGan = [2, 4, 6, 8, 0][yearGanIndex % 5];
  const monthNo = monthOrderFromYin[start.monthZhi];
  const monthGanIndex = (firstMonthGan + monthNo - 1) % 10;
  const monthZhiIndex = Zhi.indexOf(start.monthZhi);

  return {
    gan: Gan[monthGanIndex],
    zhi: start.monthZhi,
    ganIndex: monthGanIndex,
    zhiIndex: monthZhiIndex,
    ganZhi: Gan[monthGanIndex] + start.monthZhi,
    monthNo: monthNo,
    startTerm: start.term
  };
}

function getBuildStar(dayGanZhi, monthZhi) {
  const dayZhi = dayGanZhi ? dayGanZhi.charAt(1) : '';
  const dayZhiIndex = Zhi.indexOf(dayZhi);
  const monthZhiIndex = Zhi.indexOf(monthZhi);
  if (dayZhiIndex < 0 || monthZhiIndex < 0) return '';
  return buildStars[(dayZhiIndex - monthZhiIndex + 12) % 12];
}

function getDayGod(dayGanZhi, monthZhi) {
  const dayZhi = dayGanZhi ? dayGanZhi.charAt(1) : '';
  const dayZhiIndex = Zhi.indexOf(dayZhi);
  const monthZhiIndex = Zhi.indexOf(monthZhi);
  if (dayZhiIndex < 0 || monthZhiIndex < 0) return '';
  const qingLongStarts = {
    '寅': '子', '申': '子',
    '卯': '寅', '酉': '寅',
    '辰': '辰', '戌': '辰',
    '巳': '午', '亥': '午',
    '午': '申', '子': '申',
    '未': '戌', '丑': '戌'
  };
  const startZhiIndex = Zhi.indexOf(qingLongStarts[monthZhi]);
  return dayGodNames[(dayZhiIndex - startZhiIndex + 12) % 12];
}

function getGodDirections(dayGanZhi) {
  const dayGan = dayGanZhi ? dayGanZhi.charAt(0) : '';
  const moneyGodDirections = {
    '甲': '东北', '乙': '东北',
    '丙': '西南', '丁': '西南',
    '戊': '正北', '己': '正北',
    '庚': '正东', '辛': '正东',
    '壬': '正南', '癸': '正南'
  };
  const joyGodDirections = {
    '甲': '东北', '己': '东北',
    '乙': '西北', '庚': '西北',
    '丙': '西南', '辛': '西南',
    '丁': '正南', '壬': '正南',
    '戊': '东南', '癸': '东南'
  };
  const blessingGodDirections = {
    '甲': '正北', '己': '正北',
    '乙': '西南', '庚': '西南',
    '丙': '西北', '辛': '西北',
    '丁': '东南', '壬': '东南',
    '戊': '东北', '癸': '东北'
  };
  return [
    { name: '财神', value: moneyGodDirections[dayGan] || '' },
    { name: '喜神', value: joyGodDirections[dayGan] || '' },
    { name: '福神', value: blessingGodDirections[dayGan] || '' }
  ];
}

function getChongSha(dayGanZhi) {
  const dayZhi = dayGanZhi ? dayGanZhi.charAt(1) : '';
  const dayZhiIndex = Zhi.indexOf(dayZhi);
  if (dayZhiIndex < 0) return null;
  const oppositeZhi = Zhi[(dayZhiIndex + 6) % 12];
  const animals = {
    '子': '鼠', '丑': '牛', '寅': '虎', '卯': '兔', '辰': '龙', '巳': '蛇',
    '午': '马', '未': '羊', '申': '猴', '酉': '鸡', '戌': '狗', '亥': '猪'
  };
  const shaByZhi = {
    '申': '南', '子': '南', '辰': '南',
    '亥': '西', '卯': '西', '未': '西',
    '寅': '北', '午': '北', '戌': '北',
    '巳': '东', '酉': '东', '丑': '东'
  };
  return {
    chongZhi: oppositeZhi,
    chongAnimal: animals[oppositeZhi],
    sha: shaByZhi[dayZhi] || ''
  };
}

function getPengZu(dayGanZhi) {
  const dayGan = dayGanZhi ? dayGanZhi.charAt(0) : '';
  const dayZhi = dayGanZhi ? dayGanZhi.charAt(1) : '';
  const ganText = {
    '甲': '甲不开仓，财物耗散',
    '乙': '乙不栽植，千株不长',
    '丙': '丙不修灶，必见灾殃',
    '丁': '丁不剃头，头必生疮',
    '戊': '戊不受田，田主不祥',
    '己': '己不破券，二比并亡',
    '庚': '庚不经络，织机虚张',
    '辛': '辛不合酱，主人不尝',
    '壬': '壬不汲水，更难提防',
    '癸': '癸不词讼，理弱敌强'
  };
  const zhiText = {
    '子': '子不问卜，自惹祸殃',
    '丑': '丑不冠带，主不还乡',
    '寅': '寅不祭祀，神鬼不尝',
    '卯': '卯不穿井，水泉不香',
    '辰': '辰不哭泣，必主重丧',
    '巳': '巳不远行，财物伏藏',
    '午': '午不苫盖，屋主更张',
    '未': '未不服药，毒气入肠',
    '申': '申不安床，鬼祟入房',
    '酉': '酉不宴客，醉坐颠狂',
    '戌': '戌不吃犬，作怪上床',
    '亥': '亥不嫁娶，不利新郎'
  };
  return [ganText[dayGan] || '', zhiText[dayZhi] || ''].filter(Boolean);
}

// 根据小时获取时辰地支
function getShiChen(hour) {
  if (hour === 23 || hour === 0) return '子';
  if (hour >= 1 && hour < 3) return '丑';
  if (hour >= 3 && hour < 5) return '寅';
  if (hour >= 5 && hour < 7) return '卯';
  if (hour >= 7 && hour < 9) return '辰';
  if (hour >= 9 && hour < 11) return '巳';
  if (hour >= 11 && hour < 13) return '午';
  if (hour >= 13 && hour < 15) return '未';
  if (hour >= 15 && hour < 17) return '申';
  if (hour >= 17 && hour < 19) return '酉';
  if (hour >= 19 && hour < 21) return '戌';
  if (hour >= 21 && hour < 23) return '亥';
  return '子';
}

// 获取时辰索引（子时=0）
function getShiChenIndex(zhi) {
  return Zhi.indexOf(zhi);
}

// 获取当前农历信息
// 注意：传统历法中子时（23:00-01:00）为一日之始，23:00后日期当后移一天
function getNowLunar() {
  const now = new Date();
  let year = now.getFullYear();
  let month = now.getMonth() + 1;
  let day = now.getDate();
  let hour = now.getHours();
  let minute = now.getMinutes();

  // 子时换日：23:00后归为次日（农历下一天）
  if (hour >= 23) {
    const nextDay = new Date(now);
    nextDay.setDate(nextDay.getDate() + 1);
    year = nextDay.getFullYear();
    month = nextDay.getMonth() + 1;
    day = nextDay.getDate();
  }

  return {
    solar: {
      year: year,
      month: month,
      day: day,
      hour: hour,
      minute: minute,
      isNextDay: hour >= 23
    },
    lunar: solar2lunar(year, month, day),
    shichen: getShiChen(hour)
  };
}

// 返回农历月份选项，包含闰月；value 用数字月份，闰月用负数表示。
function getLunarMonthOptions(y) {
  const leap = leapMonth(y);
  const months = [];
  for (let m = 1; m <= 12; m++) {
    months.push({
      value: m,
      month: m,
      isLeap: false,
      days: monthDays(y, m),
      label: monthName[m-1] + '月'
    });
    if (leap === m) {
      months.push({
        value: -m,
        month: m,
        isLeap: true,
        days: leapDays(y),
        label: '闰' + monthName[m-1] + '月'
      });
    }
  }
  return months;
}

function lunarMonthDays(y, m, isLeap) {
  if (isLeap) return leapDays(y);
  return monthDays(y, m);
}

module.exports = {
  solar2lunar,
  lunar2solar,
  getShiChen,
  getShiChenIndex,
  getNowLunar,
  leapMonth,
  leapDays,
  monthDays,
  lYearDays,
  isLeapYear,
  getLunarMonthOptions,
  lunarMonthDays,
  getSolarTermDate,
  getSolarTermRange,
  getGanZhiDay,
  getGanZhiYearInfo,
  getJieMonthInfo,
  getBuildStar,
  getDayGod,
  getGodDirections,
  getChongSha,
  getPengZu,
  Gan,
  Zhi,
  Animals,
  monthName,
  nStr1,
  nStr2,
  shiChenHour,
  lunarInfo,
  SolarTerms,
  buildStars,
  dayGodNames,
  yellowGods
};
