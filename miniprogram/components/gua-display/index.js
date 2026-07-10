Component({
  properties: {
    yao: {
      type: Array,
      value: [],
      observer: function(newVal) {
        this.calcLabels(newVal);
      }
    },
    changingYao: {
      type: Array,
      value: [false, false, false, false, false, false]
    },
    showLabels: {
      type: Boolean,
      value: true
    }
  },

  data: {
    yaoLabels: ['初六', '六二', '六三', '六四', '六五', '上六']
  },

  lifetimes: {
    attached: function() {
      this.calcLabels(this.properties.yao);
    }
  },

  methods: {
    calcLabels: function(yaoArr) {
      if (!yaoArr || yaoArr.length !== 6) return;
      var labelNames = ['初', '二', '三', '四', '五', '上'];
      var labels = [];
      for (var i = 0; i < 6; i++) {
        var isYang = yaoArr[i] === 1;
        var numChar = isYang ? '九' : '六';
        if (i === 0) {
          labels.push(numChar + labelNames[i]);
        } else if (i === 5) {
          labels.push(labelNames[i] + numChar);
        } else {
          labels.push(numChar + labelNames[i]);
        }
      }
      this.setData({ yaoLabels: labels });
    }
  }
});
