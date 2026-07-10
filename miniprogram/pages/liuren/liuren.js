const { LIUREN_PALACES, divinate } = require('../../utils/liuren.js');
const { getNowLunar, solar2lunar } = require('../../utils/lunar.js');
const { saveRecord, getDailyCount, incDailyCount } = require('../../utils/storage.js');
const app = getApp();

var ZHI = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
var LUNAR_DAY_NAMES = ['初一','初二','初三','初四','初五','初六','初七','初八','初九','初十',
  '十一','十二','十三','十四','十五','十六','十七','十八','十九','二十',
  '廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'];
var LUNAR_MONTH_NAMES = ['正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','冬月','腊月'];
var SHICHEN_LABELS = ['子时(23-1点)','丑时(1-3点)','寅时(3-5点)','卯时(5-7点)','辰时(7-9点)','巳时(9-11点)',
  '午时(11-13点)','未时(13-15点)','申时(15-17点)','酉时(17-19点)','戌时(19-21点)','亥时(21-23点)'];

Page({
  data: {
    step: 1,
    question: '',
    calMode: 'lunar',
    year: 2026, month: 1, day: 1, shichenIdx: 0,
    yearList: [], monthList: [], dayList: [],
    yearIndex: 0, monthIndex: 0, dayIndex: 0,
    shichenList: SHICHEN_LABELS,
    isLeap: false,
    solarYear: 2026, solarMonth: 7, solarDay: 8,
    solarYearList: [], solarMonthList: [], solarDayList: [],
    solarYearIdx: 0, solarMonthIdx: 6, solarDayIdx: 7,
    nextDayHint: false,
    timeSummary: '',
    timeSubSummary: '',
    result: null
  },

  onLoad: function() {
    this.initPickers();
    this.useCurrentTime();
  },

  initPickers: function() {
    var yearList = [];
    for (var y = 1950; y <= 2100; y++) yearList.push(y + '年');
    var monthList = LUNAR_MONTH_NAMES.slice();
    var dayList = LUNAR_DAY_NAMES.slice();
    var syList = [], smList = [], sdList = [];
    for (var y2 = 1950; y2 <= 2100; y2++) syList.push(y2 + '年');
    for (var m2 = 1; m2 <= 12; m2++) smList.push(m2 + '月');
    for (var d2 = 1; d2 <= 31; d2++) sdList.push(d2 + '日');
    this.setData({
      yearList: yearList, monthList: monthList, dayList: dayList,
      solarYearList: syList, solarMonthList: smList, solarDayList: sdList
    });
  },

  useCurrentTime: function() {
    var nl = getNowLunar();
    var now = new Date();
    var y = now.getFullYear();
    var m = now.getMonth() + 1;
    var d = now.getDate();
    var h = now.getHours();
    var scIdx = this.getShichenIndexByHour(h >= 23 ? 0 : h);

    var lu = nl.lunar || {};
    var lunarYear = lu.year || y;
    var lunarMonth = lu.month || m;
    var lunarDay = lu.day || d;
    var lunarIsLeap = lu.isLeap || false;

    var solarDays = new Date(y, m, 0).getDate();
    var sdl = [];
    for (var j = 1; j <= solarDays; j++) sdl.push(j + '日');

    this.setData({
      year: lunarYear,
      month: lunarMonth,
      day: lunarDay,
      shichenIdx: scIdx,
      isLeap: lunarIsLeap,
      yearIndex: lunarYear - 1950,
      monthIndex: lunarMonth - 1,
      dayIndex: lunarDay - 1,
      solarYear: y, solarMonth: m, solarDay: d,
      solarYearIdx: y - 1950,
      solarMonthIdx: m - 1,
      solarDayIdx: d - 1,
      solarDayList: sdl,
      nextDayHint: h >= 21
    }, this.updateTimeSummary.bind(this));
  },

  getShichenIndexByHour: function(hour) {
    if (hour >= 23 || hour < 1) return 0;
    if (hour < 3) return 1;
    if (hour < 5) return 2;
    if (hour < 7) return 3;
    if (hour < 9) return 4;
    if (hour < 11) return 5;
    if (hour < 13) return 6;
    if (hour < 15) return 7;
    if (hour < 17) return 8;
    if (hour < 19) return 9;
    if (hour < 21) return 10;
    return 11;
  },

  updateSolarDayList: function() {
    var y = this.data.solarYear;
    var m = this.data.solarMonth;
    var days = new Date(y, m, 0).getDate();
    var dl = [];
    for (var i = 1; i <= days; i++) dl.push(i + '日');
    var di = Math.min(this.data.solarDayIdx, days - 1);
    this.setData({ solarDayList: dl, solarDayIdx: di, solarDay: di + 1 });
  },

  switchCal: function(e) {
    this.setData({ calMode: e.currentTarget.dataset.mode }, this.updateTimeSummary.bind(this));
  },

  onQuestionInput: function(e) {
    this.setData({ question: e.detail.value });
  },

  onYearChange: function(e) {
    var idx = parseInt(e.detail.value);
    this.setData({ yearIndex: idx, year: idx + 1950 }, this.updateTimeSummary.bind(this));
  },
  onMonthChange: function(e) {
    var idx = parseInt(e.detail.value);
    this.setData({ monthIndex: idx, month: idx + 1 }, this.updateTimeSummary.bind(this));
  },
  onDayChange: function(e) {
    var idx = parseInt(e.detail.value);
    this.setData({ dayIndex: idx, day: idx + 1 }, this.updateTimeSummary.bind(this));
  },
  onShichenChange: function(e) {
    this.setData({ shichenIdx: parseInt(e.detail.value) }, this.updateTimeSummary.bind(this));
  },

  onSolarYearChange: function(e) {
    var idx = parseInt(e.detail.value);
    var self = this;
    this.setData({ solarYearIdx: idx, solarYear: idx + 1950 }, function() {
      self.updateSolarDayList();
      self.syncSolarToLunar();
    });
  },
  onSolarMonthChange: function(e) {
    var idx = parseInt(e.detail.value);
    var self = this;
    this.setData({ solarMonthIdx: idx, solarMonth: idx + 1 }, function() {
      self.updateSolarDayList();
      self.syncSolarToLunar();
    });
  },
  onSolarDayChange: function(e) {
    var idx = parseInt(e.detail.value);
    this.setData({ solarDayIdx: idx, solarDay: idx + 1 }, this.syncSolarToLunar.bind(this));
  },

  syncSolarToLunar: function() {
    var y = this.data.solarYear;
    var m = this.data.solarMonth;
    var d = this.data.solarDay;
    var maxDay = new Date(y, m, 0).getDate();
    if (d > maxDay) {
      d = maxDay;
      this.setData({ solarDay: d, solarDayIdx: d - 1 });
    }
    try {
      var nl = solar2lunar(y, m, d);
      if (nl) {
        this.setData({
          year: nl.year, month: nl.month, day: nl.day, isLeap: nl.isLeap,
          yearIndex: nl.year - 1950,
          monthIndex: nl.month - 1,
          dayIndex: nl.day - 1
        }, this.updateTimeSummary.bind(this));
      }
    } catch(e) {
      this.updateTimeSummary();
    }
  },

  updateTimeSummary: function() {
    var shichen = SHICHEN_LABELS[this.data.shichenIdx] || '';
    var lunarMonth = (this.data.isLeap ? '闰' : '') + (LUNAR_MONTH_NAMES[this.data.month - 1] || (this.data.month + '月'));
    var lunarDay = LUNAR_DAY_NAMES[this.data.day - 1] || (this.data.day + '日');
    var lunarText = this.data.year + '年 ' + lunarMonth + lunarDay;
    var solarText = this.data.solarYear + '年' + this.data.solarMonth + '月' + this.data.solarDay + '日';
    var primary = this.data.calMode === 'solar' ? solarText : lunarText;
    var secondary = this.data.calMode === 'solar' ? ('对应农历 ' + lunarText) : ('对应公历 ' + solarText);
    this.setData({
      timeSummary: primary + ' · ' + shichen,
      timeSubSummary: secondary
    });
  },

  startDivinate: function() {
    if (!this.data.question.trim()) {
      wx.showToast({ title: '请输入今天想聊点什么：', icon: 'none' });
      return;
    }
    var limitEnabled = app.globalData.dailyLimit !== false;
    if (limitEnabled && getDailyCount() >= 3) {
      wx.showModal({ title: '提示', content: '今日探索已达三次，事不过三', showCancel: false });
      return;
    }
    var zhi = ZHI[this.data.shichenIdx];
    var r = divinate(this.data.month, this.data.day, zhi);
    if (limitEnabled) {
      incDailyCount();
      app.globalData.dailyCount = getDailyCount();
    }
    saveRecord({
      type: 'liuren', question: this.data.question,
      palaceName: r.palace.name, fortune: r.palace.fortune
    });
    this.setData({ step: 2, result: r });
  },

  reDivinate: function() {
    this.setData({ step: 1, result: null });
  },
  backHome: function() {
    wx.navigateBack();
  }
});
