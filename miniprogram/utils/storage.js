// ========================================
// 本地存储工具 - 微信小程序版
// ========================================

var RECORDS_KEY = 'tianji_records';
var RECORDS_BACKUP_KEY = 'tianji_records_backup';
var DAILY_KEY = 'tianji_daily_';
var MAX_RECORDS = 100;

function isRecords(value) {
  return Array.isArray(value) && value.every(function(record) {
    return record && typeof record === 'object' && typeof record.id === 'number';
  });
}

function readRecords(key) {
  try {
    var records = wx.getStorageSync(key);
    return isRecords(records) ? records : null;
  } catch(e) {
    return null;
  }
}

function writeRecords(records) {
  // Keep a second copy so a transient storage read failure cannot overwrite history.
  wx.setStorageSync(RECORDS_BACKUP_KEY, records);
  try {
    wx.setStorageSync(RECORDS_KEY, records);
  } catch(e) {
    // The backup is already durable; getRecords() will restore the primary copy later.
    return false;
  }
  return true;
}

function hasStorageKey(key) {
  try {
    return wx.getStorageInfoSync().keys.indexOf(key) !== -1;
  } catch(e) {
    return null;
  }
}

function getRecordsForWrite() {
  var backupRecords = readRecords(RECORDS_BACKUP_KEY);
  if (backupRecords !== null) return backupRecords.slice();

  var records = readRecords(RECORDS_KEY);
  if (records !== null) return records.slice();

  // A present but unreadable key must never be replaced by an empty list.
  if (hasStorageKey(RECORDS_KEY) || hasStorageKey(RECORDS_BACKUP_KEY)) return null;
  return [];
}

function notifyStorageError() {
  try {
    wx.showToast({ title: '提问记录暂时无法读取，原数据已保留', icon: 'none' });
  } catch(e) {}
}

function getTodayKey() {
  var now = new Date();
  var y = now.getFullYear();
  var m = now.getMonth() + 1;
  var d = now.getDate();
  return y + '-' + (m < 10 ? '0' + m : m) + '-' + (d < 10 ? '0' + d : d);
}

function getRecords() {
  var backupRecords = readRecords(RECORDS_BACKUP_KEY);
  if (backupRecords !== null) {
    // The backup remains the source of truth, but avoid synchronous rewrites on every page show.
    if (readRecords(RECORDS_KEY) === null) {
      try { wx.setStorageSync(RECORDS_KEY, backupRecords); } catch(e) {}
    }
    return backupRecords.slice();
  }

  var records = readRecords(RECORDS_KEY);
  if (records !== null) {
    try { wx.setStorageSync(RECORDS_BACKUP_KEY, records); } catch(e) {}
    return records.slice();
  }

  return [];
}

function saveRecord(record) {
  var records = getRecordsForWrite();
  if (records === null) {
    notifyStorageError();
    return null;
  }
  record.id = Date.now();
  records.unshift(record);
  if (records.length > MAX_RECORDS) records.length = MAX_RECORDS;
  try {
    writeRecords(records);
  } catch(e) {
    notifyStorageError();
    return null;
  }
  return record;
}

function deleteRecord(id) {
  var records = getRecordsForWrite();
  if (records === null) {
    notifyStorageError();
    return false;
  }
  records = records.filter(function(r) { return r.id !== id; });
  try {
    writeRecords(records);
    return true;
  } catch(e) {
    notifyStorageError();
    return false;
  }
}

function clearRecords() {
  writeRecords([]);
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
