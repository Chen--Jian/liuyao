// ========================================
// 本地存储工具 - 微信小程序版
// ========================================

var RECORDS_KEY = 'tianji_records';
var DAILY_KEY = 'tianji_daily_';

function getTodayKey() {
  var now = new Date();
  var y = now.getFullYear();
  var m = now.getMonth() + 1;
  var d = now.getDate();
  return y + '-' + (m < 10 ? '0' + m : m) + '-' + (d < 10 ? '0' + d : d);
}

function getRecords() {
  try {
    return wx.getStorageSync(RECORDS_KEY) || [];
  } catch(e) { return []; }
}

function saveRecord(record) {
  var records = getRecords();
  record.id = Date.now();
  records.unshift(record);
  if (records.length > 100) records.length = 100;
  wx.setStorageSync(RECORDS_KEY, records);
  return record;
}

function deleteRecord(id) {
  var records = getRecords().filter(function(r) { return r.id !== id; });
  wx.setStorageSync(RECORDS_KEY, records);
}

function clearRecords() {
  wx.setStorageSync(RECORDS_KEY, []);
}

function getDailyCount() {
  var today = getTodayKey();
  try {
    return wx.getStorageSync(DAILY_KEY + today) || 0;
  } catch(e) { return 0; }
}

function incDailyCount() {
  var today = getTodayKey();
  var count = getDailyCount() + 1;
  wx.setStorageSync(DAILY_KEY + today, count);
  return count;
}

module.exports = {
  getTodayKey: getTodayKey,
  getRecords: getRecords,
  saveRecord: saveRecord,
  deleteRecord: deleteRecord,
  clearRecords: clearRecords,
  getDailyCount: getDailyCount,
  incDailyCount: incDailyCount
};
