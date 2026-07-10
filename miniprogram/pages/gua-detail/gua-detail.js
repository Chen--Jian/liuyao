const { ALL_GUA } = require('../../utils/data.js');

Page({
  data: { gua: null, currentTab: 'original' },

  onLoad: function(options) {
    var gua = null;
    if (options.guaId) {
      var id = parseInt(options.guaId);
      for (var i = 0; i < ALL_GUA.length; i++) {
        if (ALL_GUA[i].id === id) { gua = ALL_GUA[i]; break; }
      }
    } else if (options.guaJson) {
      try { gua = JSON.parse(decodeURIComponent(options.guaJson)); } catch(e) {}
    }
    if (gua) {
      this.setData({ gua: gua });
      wx.setNavigationBarTitle({ title: gua.name });
    }
  },

  switchTab: function(e) {
    this.setData({ currentTab: e.currentTarget.dataset.tab });
  }
});