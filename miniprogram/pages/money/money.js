const { ALL_GUA, getGuaByYao, getFortuneEmoji, getFortuneDesc } = require('../../utils/data.js');
const { shakeGua, getChangedYao } = require('../../utils/money.js');
const { saveRecord, incDailyCount, getDailyCount } = require('../../utils/storage.js');
const app = getApp();

Page({
  data: {
    step: 1,
    question: '',
    categories: [
      { key: 'all', name: '综合' },
      { key: 'career', name: '事业' },
      { key: 'wealth', name: '财运' },
      { key: 'marriage', name: '婚姻' },
      { key: 'health', name: '健康' },
      { key: 'travel', name: '出行' },
      { key: 'lost', name: '失物' }
    ],
    selectedCategory: 'all',
    shaking: false,
    shakeText: '摇象中...',
    coinSlots: [],
    result: null,
    currentTab: 'interpret',
    fortuneLevel: '',
    fortuneEmoji: '',
    fortuneDesc: '',
    changedNote: '',
    guaBrief: '',
    actionAdvice: '',
    changingLines: [],
    changingNamesStr: '',
    imageInterps: [],
    reversedSlots: []
  },

  onQuestionInput: function(e) {
    this.setData({ question: e.detail.value });
  },

  selectCategory: function(e) {
    var key = e.currentTarget.dataset.key;
    this.setData({ selectedCategory: key });
    app.globalData.selectedCategory = key;
  },

  startShake: function() {
    if (!this.data.question.trim()) {
      wx.showToast({ title: '请输入今天想聊点什么：', icon: 'none' });
      return;
    }
    var limitEnabled = app.globalData.dailyLimit !== false;
    if (limitEnabled && getDailyCount() >= 3) {
      wx.showModal({ title: '提示', content: '今日探索已达三次，事不过三，明日再来。', showCancel: false });
      return;
    }
    this.triggerShakeFeedback();

    var yaoNames = ['初','二','三','四','五','上'];
    var emptySlots = yaoNames.map(function(pos, i) {
      return { pos: pos, filled: false, coins: [], yaoLabel: '', yaoClass: '', index: i };
    });
    this.setData({ step: 2, shaking: true, shakeText: '摇象中...', coinSlots: emptySlots });

    var self = this;
    var result = shakeGua();

    // 简化：直接准备所有爻的数据，一次性setData显示
    var filledSlots = [];
    for (var i = 0; i < 6; i++) {
      var r = result.yaoResults[i];
      var coinFaces = r.coins.map(function(c) {
        return { text: c === 1 ? '背' : '字', cls: c === 1 ? 'bei' : 'zi' };
      });
      var yaoLabel, yaoClass;
      if (r.value === 1) {
        yaoLabel = r.isChanging ? '老阳○' : '少阳';
        yaoClass = r.isChanging ? 'old-yang' : 'shao-yang';
      } else {
        yaoLabel = r.isChanging ? '老阴×' : '少阴';
        yaoClass = r.isChanging ? 'old-yin' : 'shao-yin';
      }
      filledSlots.push({
        pos: yaoNames[i], filled: true, coins: coinFaces,
        yaoLabel: yaoLabel, yaoClass: yaoClass, index: i
      });
    }

    // 延迟一下显示结果，避免太突兀
    setTimeout(function() {
      self.setData({ shakeText: '成象！', coinSlots: filledSlots });
      setTimeout(function() {
        self.showResult(result);
      }, 500);
    }, 800);
  },

  triggerShakeFeedback: function() {
    if (wx.vibrateLong) {
      wx.vibrateLong({
        fail: function() {
          if (wx.vibrateShort) {
            wx.vibrateShort({ type: 'heavy' });
          }
        }
      });
      if (wx.vibrateShort) {
        setTimeout(function() {
          wx.vibrateShort({ type: 'heavy' });
        }, 430);
      }
    } else if (wx.vibrateShort) {
      wx.vibrateShort({ type: 'heavy' });
      setTimeout(function() {
        wx.vibrateShort({ type: 'heavy' });
      }, 180);
      setTimeout(function() {
        wx.vibrateShort({ type: 'heavy' });
      }, 360);
    }
  },

  showResult: function(result) {
    var levelClassMap = { '大吉':'level-daji', '吉':'level-ji', '平':'level-ping', '凶':'level-xiong', '大凶':'level-daxiong' };
    var gua = getGuaByYao(result.yao);
    gua.levelClass = levelClassMap[gua.fortuneLevel] || 'level-ping';
    var hasChanging = false;
    for (var i = 0; i < 6; i++) { if (result.changingYao[i]) { hasChanging = true; break; } }
    var changedGua = null;
    if (hasChanging) {
      var changedYaoArr = getChangedYao(result.yao, result.changingYao);
      changedGua = getGuaByYao(changedYaoArr);
      changedGua.levelClass = levelClassMap[changedGua.fortuneLevel] || 'level-ping';
    }

    var limitEnabled = app.globalData.dailyLimit !== false;
    if (limitEnabled) {
      incDailyCount();
      app.globalData.dailyCount = getDailyCount();
    }

    var cat = this.data.selectedCategory;
    var fortuneLevel = gua.fortuneLevel || '平';
    var fortuneEmoji = getFortuneEmoji(fortuneLevel);
    var fortuneDesc = getFortuneDesc(fortuneLevel);

    var changedNote = '';
    if (hasChanging && changedGua) {
      var changedLevel = changedGua.fortuneLevel || '平';
      var order = { '大凶':0, '凶':1, '平':2, '吉':3, '大吉':4 };
      var shortName = changedGua.shortName || changedGua.name;
      if (order[changedLevel] > order[fortuneLevel]) {
        changedNote = '变象「' + shortName + '」为' + changedLevel + '，事有转机，先凶后吉。';
      } else if (order[changedLevel] < order[fortuneLevel]) {
        changedNote = '变象「' + shortName + '」为' + changedLevel + '，先吉后凶，需防变故。';
      } else {
        changedNote = '变象「' + shortName + '」同为' + changedLevel + '，始终如一。';
      }
    }

    var coreMeaning = gua.coreMeaning || '';
    var guaBrief = coreMeaning.length > 80 ? coreMeaning.substring(0, 80) + '...' : coreMeaning;

    var yaoNames = ['初','二','三','四','五','上'];
    var changingLines = [];
    var changingNameList = [];
    for (var idx = 0; idx < 6; idx++) {
      if (result.changingYao[idx]) {
        var posName = yaoNames[idx];
        var isYang = result.yao[idx] === 1;
        var yaoName;
        if (idx === 0) yaoName = '初' + (isYang ? '九' : '六');
        else if (idx === 5) yaoName = '上' + (isYang ? '九' : '六');
        else yaoName = (isYang ? '九' : '六') + posName;
        var yaoCi = (gua.yaoCi && gua.yaoCi[idx]) ? gua.yaoCi[idx] : null;
        changingLines.push({
          name: yaoName + (isYang ? '阳动' : '阴动'),
          text: yaoCi ? yaoCi.text : '',
          meaning: yaoCi ? (yaoCi.meaning || '') : ''
        });
        changingNameList.push(yaoName);
      }
    }
    var changingNamesStr = changingNameList.length > 0 ? changingNameList.join('、') + '爻动' : '';

    var imageInterps = [];
    if (gua.imageInterp) {
      for (var j = 0; j < gua.imageInterp.length; j++) {
        var item = gua.imageInterp[j];
        var isHighlight = cat === 'all' || item.cat === cat || item.cat === 'all';
        imageInterps.push({ icon: item.icon, text: item.text, highlight: isHighlight, bad: item.bad });
      }
    }

    var reversedSlots = [];
    for (var k = 5; k >= 0; k--) {
      var r2 = result.yaoResults[k];
      var slot = {
        pos: yaoNames[k], filled: true,
        coins: r2.coins.map(function(c) { return { text: c===1?'背':'字', cls: c===1?'bei':'zi' }; }),
        yaoLabel: '', yaoClass: ''
      };
      if (r2.value === 1) {
        slot.yaoLabel = r2.isChanging ? '老阳○' : '少阳';
        slot.yaoClass = r2.isChanging ? 'old-yang' : 'shao-yang';
      } else {
        slot.yaoLabel = r2.isChanging ? '老阴×' : '少阴';
        slot.yaoClass = r2.isChanging ? 'old-yin' : 'shao-yin';
      }
      reversedSlots.push(slot);
    }

    saveRecord({
      type: 'money', question: this.data.question, category: cat,
      guaId: gua.id, guaName: gua.name,
      changedGuaName: changedGua ? changedGua.name : '',
      fortuneLevel: fortuneLevel,
      yao: result.yao, changingYao: result.changingYao
    });

    this.setData({
      step: 3, shaking: false,
      result: { gua: gua, changedGua: changedGua, yao: result.yao, changingYao: result.changingYao, yaoResults: result.yaoResults, hasChanging: hasChanging },
      fortuneLevel: fortuneLevel, fortuneEmoji: fortuneEmoji, fortuneDesc: fortuneDesc,
      changedNote: changedNote, guaBrief: guaBrief,
      actionAdvice: gua.actionAdvice || '宜静守正道，相机而行。',
      changingLines: changingLines, changingNamesStr: changingNamesStr,
      imageInterps: imageInterps, reversedSlots: reversedSlots,
      currentTab: 'interpret'
    });
  },

  switchTab: function(e) {
    this.setData({ currentTab: e.currentTarget.dataset.tab });
  },

  again: function() {
    this.setData({
      step: 1, question: '', selectedCategory: 'all',
      shaking: false, coinSlots: [], result: null, currentTab: 'interpret',
      reversedSlots: [], changingLines: [], changingNamesStr: '', imageInterps: []
    });
  },

  goBack: function() {
    wx.navigateBack();
  }
});
