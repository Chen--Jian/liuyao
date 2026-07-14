const { getRecords, clearRecords, deleteRecord } = require('../../utils/storage.js');

Page({
  data: {
    records: [],
    hasLoaded: false
  },

  onShow: function() {
    this.scheduleLoadRecords();
  },

  scheduleLoadRecords: function() {
    var self = this;
    clearTimeout(this._loadRecordsTimer);
    this._loadRecordsTimer = setTimeout(function() {
      self.loadRecords();
    }, 0);
  },

  loadRecords: function() {
    var records = getRecords();
    records.sort(function(a, b) { return b.id - a.id; });
    var signature = records.map(function(record) {
      return [record.id, record.question, record.guaId || '', record.palaceName || '', record.fortuneLevel || record.fortune || ''].join('|');
    }).join('~');
    if (signature === this._recordsSignature && this.data.hasLoaded) return;
    this._recordsSignature = signature;
    var formatted = [];
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      formatted.push({
        id: r.id,
        type: r.type,
        question: r.question,
        typeLabel: r.type === 'money' ? '六层象意' : '六壬小助手',
        guaId: r.guaId || '',
        resultLabel: r.type === 'money' ? (r.guaName || '') : (r.palaceName || ''),
        fortune: r.fortuneLevel || r.fortune || '',
        timeStr: this.formatTime(r.id)
      });
    }
    this.setData({ records: formatted, hasLoaded: true });
  },

  formatTime: function(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    var y = d.getFullYear();
    var m = (d.getMonth() + 1);
    var day = d.getDate();
    var h = d.getHours();
    var min = d.getMinutes();
    return y + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day) + ' ' + (h < 10 ? '0' + h : h) + ':' + (min < 10 ? '0' + min : min);
  },

  goDetail: function(e) {
    var idx = e.currentTarget.dataset.index;
    var record = this.data.records[idx];
    if (!record) return;
    if (record.type === 'money' && record.guaId) {
      wx.navigateTo({
        url: '/pages/gua-detail/gua-detail?guaId=' + record.guaId
      });
      return;
    }
    wx.showToast({
      title: '六壬趣味问答记录暂不支持详情',
      icon: 'none'
    });
  },

  onDelete: function(e) {
    var idx = e.currentTarget.dataset.index;
    var record = this.data.records[idx];
    var self = this;
    wx.showModal({
      title: '确认删除',
      content: '删除后不可恢复',
      success: function(res) {
        if (res.confirm) {
          deleteRecord(record.id);
          self.loadRecords();
        }
      }
    });
  },

  onClearAll: function() {
    if (this.data.records.length === 0) return;
    var self = this;
    wx.showModal({
      title: '清空提问记录',
      content: '确定清空所有提问记录？',
      success: function(res) {
        if (res.confirm) {
          clearRecords();
          self.loadRecords();
        }
      }
    });
  },

  onUnload: function() {
    clearTimeout(this._loadRecordsTimer);
  }
});
