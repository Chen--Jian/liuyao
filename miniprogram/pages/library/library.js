const { ALL_GUA } = require('../../utils/data.js');

// 模块级构建初始列表，使首屏渲染时 guaList 已有数据，消除空窗闪屏
var initialList = [];
for (var i = 0; i < ALL_GUA.length; i++) {
  var g = ALL_GUA[i];
  initialList.push({
    id: g.id,
    num: g.id,
    name: g.name,
    shortName: g.shortName,
    yao: g.yao,
    guaCi: g.guaCi,
    fortuneLevel: g.fortuneLevel
  });
}

Page({
  data: { guaList: initialList, filterKey: '' },

  onLoad: function() {
    this.preloadDetail();
  },

  preloadDetail: function() {
    if (this._didPreloadDetail || !wx.preloadPage) return;
    this._didPreloadDetail = true;
    wx.preloadPage({ url: '/pages/gua-detail/gua-detail', fail: function() {} });
  },

  onSearch: function(e) {
    var key = e.detail.value.trim();
    var all = [];
    for (var i = 0; i < ALL_GUA.length; i++) {
      var g = ALL_GUA[i];
      all.push({
        id: g.id, num: g.id, name: g.name, shortName: g.shortName,
        yao: g.yao, guaCi: g.guaCi, fortuneLevel: g.fortuneLevel
      });
    }
    var list = all;
    if (key) {
      list = [];
      for (var j = 0; j < all.length; j++) {
        var g2 = all[j];
        if (g2.name.indexOf(key) >= 0 || g2.shortName.indexOf(key) >= 0 ||
            (g2.guaCi && g2.guaCi.indexOf(key) >= 0) || g2.num.toString() === key) {
          list.push(g2);
        }
      }
    }
    this.setData({ guaList: list, filterKey: key });
  },

  goDetail: function(e) {
    var idx = e.currentTarget.dataset.index;
    var gua = this.data.guaList[idx];
    var fullGua = ALL_GUA[gua.id - 1];
    wx.navigateTo({
      url: '/pages/gua-detail/gua-detail?guaId=' + gua.id
    });
  }
});
