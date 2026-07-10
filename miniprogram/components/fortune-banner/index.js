Component({
  properties: {
    level: {
      type: String,
      value: '平'
    },
    desc: {
      type: String,
      value: ''
    },
    emoji: {
      type: String,
      value: ''
    }
  },

  data: {
    levelClass: 'ping'
  },

  observers: {
    'level, desc, emoji': function(level, desc, emoji) {
      var defaults = {
        '大吉': { cls: 'daji',    emoji: '🏆', desc: '上上大吉，诸事顺遂，鸿运当头' },
        '吉':   { cls: 'ji',      emoji: '✅', desc: '事情顺利，谋事可成，量力而行' },
        '平':   { cls: 'ping',    emoji: '⚖️', desc: '吉凶参半，守正则吉，妄动则凶' },
        '凶':   { cls: 'xiong',   emoji: '⚠️', desc: '事有阻碍，谨慎行事，待时而动' },
        '大凶': { cls: 'daxiong', emoji: '🚫', desc: '诸事不利，宜守不宜进，静待转机' }
      };

      var cfg = defaults[level] || defaults['平'];
      var displayDesc = desc || cfg.desc;
      var displayEmoji = emoji || cfg.emoji;

      this.setData({
        levelClass: cfg.cls,
        emoji: displayEmoji,
        desc: displayDesc
      });
    }
  }
});
