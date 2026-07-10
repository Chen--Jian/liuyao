const app = getApp();
const { getTodayKey } = require('../../utils/storage.js');
const lunarUtil = require('../../utils/lunar.js');

Page({
  data: {
    todayInfo: null,
    dailyCount: 0,
    dailyLimit: true,
    animationPaused: false,
    goodExpanded: false,
    avoidExpanded: false
  },

  onLoad: function() {
    this.refreshTodayInfo();
    this.preloadPages();
  },

  onShow: function() {
    this.refreshTodayInfo();
    this.refreshDaily();
    this.resumeHomeMotion();
  },

  onHide: function() {
    this.pauseHomeMotion();
  },

  refreshTodayInfo: function() {
    var now = new Date();
    var lunarInfo = lunarUtil.solar2lunar(now.getFullYear(), now.getMonth() + 1, now.getDate());
    var yearInfo = lunarUtil.getGanZhiYearInfo(now);
    var monthInfo = lunarUtil.getJieMonthInfo(now);
    var dayGanZhi = lunarUtil.getGanZhiDay(now);
    var ganzhiTags = [
      yearInfo.ganZhi,
      monthInfo.ganZhi,
      dayGanZhi
    ];
    var almanacActions = this.getAlmanacActions(now);

    this.setData({
      todayInfo: {
        solarText: now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日',
        lunarMonth: lunarInfo.monthStr,
        lunarDay: lunarInfo.dayStr,
        ganzhiTags: ganzhiTags,
        goodActions: almanacActions.good,
        goodAllActions: almanacActions.goodAll,
        avoidActions: almanacActions.avoid,
        avoidAllActions: almanacActions.avoidAll,
        solarTerm: this.getSolarTermRange(now),
        directions: lunarUtil.getGodDirections(dayGanZhi),
        buildStar: almanacActions.buildStar,
        dayGod: almanacActions.dayGod
      }
    });
  },

  getDayGanZhi: function(date) {
    return lunarUtil.getGanZhiDay(date);
  },

  getMonthGanZhi: function(lunarYear, lunarMonth) {
    var date = new Date();
    if (typeof lunarYear === 'object') date = lunarYear;
    return lunarUtil.getJieMonthInfo(date).ganZhi;
  },

  getAlmanacActions: function(date) {
    var currentDate = date || new Date();
    var monthInfo = lunarUtil.getJieMonthInfo(currentDate);
    var dayGanZhi = lunarUtil.getGanZhiDay(currentDate);
    var dayGan = dayGanZhi ? dayGanZhi.charAt(0) : '';
    var dayZhi = dayGanZhi ? dayGanZhi.charAt(1) : '';
    var buildStar = lunarUtil.getBuildStar(dayGanZhi, monthInfo.zhi);
    var dayGod = lunarUtil.getDayGod(dayGanZhi, monthInfo.zhi);
    var yellowGods = lunarUtil.yellowGods || {};
    var chongSha = lunarUtil.getChongSha(dayGanZhi);
    var pengZu = lunarUtil.getPengZu(dayGanZhi);
    var actionRules = [
      { name: '祭祀', goodBuilds: ['开'], badZhi: ['寅'] },
      { name: '祈福', goodBuilds: ['开'], badBuilds: ['建', '破', '平', '收'] },
      { name: '求嗣', goodBuilds: ['开'], badBuilds: ['建', '破', '平', '收'] },
      { name: '入学', goodBuilds: ['成', '开'] },
      { name: '冠笄', goodBuilds: ['定'], badBuilds: ['破', '平', '收', '满'] },
      { name: '出行', goodBuilds: ['开', '建'], badBuilds: ['破', '平', '收', '闭'], badZhi: ['巳'] },
      { name: '赴任', goodBuilds: ['开', '建'], badBuilds: ['破', '满', '闭'] },
      { name: '嫁娶', badBuilds: ['建', '破', '平', '收', '闭'], badZhi: ['亥'], needsYellow: true },
      { name: '订盟', badBuilds: ['建', '破', '平', '收', '闭'], needsYellow: true },
      { name: '移徙', goodBuilds: ['开', '成'], badBuilds: ['破', '平', '收', '闭'] },
      { name: '安床', goodBuilds: ['危'], badBuilds: ['破', '平', '收', '闭'], badZhi: ['申'] },
      { name: '解除', goodBuilds: ['开', '除'], badBuilds: ['建', '平', '收'] },
      { name: '沐浴', goodBuilds: ['除'], goodZhi: ['亥', '子'] },
      { name: '剃头', goodBuilds: ['除'], badBuilds: ['建', '破'] },
      { name: '动土', goodBuilds: ['开'], badBuilds: ['建', '破', '平', '收', '闭'] },
      { name: '修造', goodBuilds: ['开'], badBuilds: ['建', '破', '平', '收', '闭'] },
      { name: '上梁', goodBuilds: ['开'], badBuilds: ['建', '破', '平', '收', '闭'] },
      { name: '开市', goodBuilds: ['满', '成', '开'], badBuilds: ['破', '平', '收'] },
      { name: '交易', goodBuilds: ['满', '成', '开'], badBuilds: ['破', '平', '收'] },
      { name: '纳财', goodBuilds: ['满', '收', '开'], badBuilds: ['破', '平'] },
      { name: '开仓', goodBuilds: ['满'], badBuilds: ['破', '平', '收'], badGan: ['甲'] },
      { name: '开渠', goodBuilds: ['开'], badBuilds: ['破', '平', '收', '闭'] },
      { name: '补垣', goodBuilds: ['满', '闭'] },
      { name: '扫舍', goodBuilds: ['除'] },
      { name: '修饰垣墙', goodBuilds: ['平'] },
      { name: '平治道途', goodBuilds: ['平'] },
      { name: '破屋', goodBuilds: ['破'], badBuilds: ['建'] },
      { name: '安葬', badBuilds: ['建', '破', '平', '收'] }
    ];
    var buildGoodActions = {
      '建': ['出行', '赴任', '纳采', '求财'],
      '除': ['解除', '扫舍', '沐浴', '剃头'],
      '满': ['开市', '交易', '纳财', '补垣'],
      '平': ['修饰垣墙', '平治道途', '整理', '静修'],
      '定': ['冠笄', '订盟', '纳采', '安床'],
      '执': ['立约', '交易', '纳财', '修整'],
      '危': ['安床', '整理', '静修', '祈安'],
      '成': ['入学', '开市', '交易', '移徙'],
      '收': ['纳财', '收账', '捕捉', '入仓'],
      '开': ['祭祀', '祈福', '求嗣', '开市']
    };
    var buildBadActions = {
      '建': ['嫁娶', '动土', '安葬', '开仓'],
      '满': ['冠笄', '赴任', '远行', '争讼'],
      '平': ['祈福', '嫁娶', '动土', '开市'],
      '破': ['嫁娶', '开市', '动土', '安葬'],
      '收': ['出行', '嫁娶', '开市', '动土'],
      '闭': ['出行', '移徙', '嫁娶', '动土']
    };
    var good = [];
    var avoid = [];

    for (var i = 0; i < actionRules.length; i++) {
      var rule = actionRules[i];
      var isGood = this.includesItem(rule.goodBuilds, buildStar) || this.includesItem(rule.goodZhi, dayZhi);
      var isBad = this.includesItem(rule.badBuilds, buildStar) || this.includesItem(rule.badZhi, dayZhi) || this.includesItem(rule.badGan, dayGan);
      if (rule.needsYellow && yellowGods[dayGod] && !isBad) isGood = true;
      if (isGood) this.pushUnique(good, rule.name);
      if (isBad) this.pushUnique(avoid, rule.name);
    }

    this.appendUnique(good, buildGoodActions[buildStar] || []);
    this.appendUnique(avoid, buildBadActions[buildStar] || []);
    if (yellowGods[dayGod]) {
      this.appendUnique(good, ['会友', '洽谈', '修整']);
    } else {
      this.prependUnique(avoid, ['重大活动', '嫁娶', '动土', '开市']);
    }

    if (dayGan === '甲') this.pushUnique(avoid, '开仓');
    if (dayZhi === '巳') this.pushUnique(avoid, '远行');
    if (dayZhi === '亥') this.pushUnique(avoid, '嫁娶');
    if (dayZhi === '申') this.pushUnique(avoid, '安床');
    if (chongSha && chongSha.chongAnimal) {
      this.pushUnique(avoid, '冲' + chongSha.chongAnimal);
    }
    if (pengZu.length) {
      for (var j = 0; j < pengZu.length; j++) {
        if (pengZu[j].indexOf('不嫁娶') !== -1) this.pushUnique(avoid, '嫁娶');
        if (pengZu[j].indexOf('不安床') !== -1) this.pushUnique(avoid, '安床');
        if (pengZu[j].indexOf('不远行') !== -1) this.pushUnique(avoid, '远行');
        if (pengZu[j].indexOf('不开仓') !== -1) this.pushUnique(avoid, '开仓');
      }
    }

    good = this.removeItems(good, avoid);
    if (good.length < 4) this.appendUnique(good, ['整理', '静修', '修整', '扫舍']);
    if (avoid.length < 4) this.appendUnique(avoid, ['争执', '仓促', '冒进', '远行']);

    return {
      good: good.slice(0, 4),
      goodAll: good,
      avoid: avoid.slice(0, 4),
      avoidAll: avoid,
      buildStar: buildStar,
      dayGod: dayGod,
      chongSha: chongSha,
      pengZu: pengZu
    };
  },

  includesItem: function(list, item) {
    return !!list && list.indexOf(item) !== -1;
  },

  pushUnique: function(list, item) {
    if (item && list.indexOf(item) === -1) list.push(item);
  },

  appendUnique: function(list, items) {
    for (var i = 0; i < items.length; i++) {
      this.pushUnique(list, items[i]);
    }
  },

  prependUnique: function(list, items) {
    for (var i = items.length - 1; i >= 0; i--) {
      if (items[i] && list.indexOf(items[i]) === -1) list.unshift(items[i]);
    }
  },

  removeItems: function(list, blocked) {
    var result = [];
    for (var i = 0; i < list.length; i++) {
      if (blocked.indexOf(list[i]) === -1) result.push(list[i]);
    }
    return result;
  },

  pickDailyItems: function(list, seed, count) {
    var result = [];
    var used = {};
    var value = seed;
    while (result.length < count) {
      value = (value * 9301 + 49297) % 233280;
      var index = value % list.length;
      if (!used[index]) {
        used[index] = true;
        result.push(list[index]);
      }
    }
    return result;
  },

  getSolarTermRange: function(date) {
    var range = lunarUtil.getSolarTermRange(date);
    var current = range.current;
    var next = range.next;
    var nextText = next.name + ' ' + next.month + '月' + next.day + '日';
    return { current: current.name, next: nextText };
  },

  getDirections: function(dayGanZhi) {
    return lunarUtil.getGodDirections(dayGanZhi);
  },

  refreshDaily: function() {
    var today = getTodayKey();
    var count = wx.getStorageSync('tianji_daily_' + today) || 0;
    var limit = wx.getStorageSync('tianji_daily_limit');
    var limitVal = limit === false ? false : true;
    app.globalData.dailyCount = count;
    app.globalData.dailyLimit = limitVal;
    this.setData({ dailyCount: count, dailyLimit: limitVal });
  },

  toggleLimit: function(e) {
    var val = e.detail.value;
    app.globalData.dailyLimit = val;
    wx.setStorageSync('tianji_daily_limit', val);
    this.setData({ dailyLimit: val });
  },

  toggleGoodExpanded: function() {
    this.setData({ goodExpanded: !this.data.goodExpanded });
  },

  toggleAvoidExpanded: function() {
    this.setData({ avoidExpanded: !this.data.avoidExpanded });
  },

  pauseHomeMotion: function() {
    if (!this.data.animationPaused) {
      this.setData({ animationPaused: true });
    }
  },

  resumeHomeMotion: function() {
    var self = this;
    clearTimeout(this._resumeMotionTimer);
    this._resumeMotionTimer = setTimeout(function() {
      if (self.data.animationPaused) {
        self.setData({ animationPaused: false });
      }
    }, 180);
  },

  preloadPages: function() {
    if (this._didPreloadPages || !wx.preloadPage) return;
    this._didPreloadPages = true;
    ['/pages/records/records', '/pages/guide/guide', '/pages/library/library', '/pages/money/money', '/pages/liuren/liuren'].forEach(function(url, index) {
      setTimeout(function() {
        wx.preloadPage({ url: url, fail: function() {} });
      }, index * 80);
    });
  },

  goMoney: function() {
    this.pauseHomeMotion();
    wx.navigateTo({ url: '/pages/money/money' });
  },

  goLiuren: function() {
    this.pauseHomeMotion();
    wx.navigateTo({ url: '/pages/liuren/liuren' });
  }
});
