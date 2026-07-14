const app = getApp();
const { getTodayKey } = require('../../utils/storage.js');
const lunarUtil = require('../../utils/lunar.js');

const WUXING_WEAR = {
  '木': { best: ['红色', '紫色', '粉色'], same: ['绿色', '青色', '墨绿'], neutral: ['白色', '银色', '灰色'], caution: ['黑色', '蓝色', '深蓝'], avoid: ['黄色', '咖色', '棕色'] },
  '火': { best: ['黄色', '咖色', '棕色'], same: ['红色', '紫色', '玫红'], neutral: ['黑色', '蓝色', '深蓝'], caution: ['绿色', '青色', '墨绿'], avoid: ['白色', '银色', '灰色'] },
  '土': { best: ['白色', '银色', '灰色'], same: ['黄色', '咖色', '棕色'], neutral: ['绿色', '青色', '墨绿'], caution: ['红色', '紫色', '粉色'], avoid: ['黑色', '蓝色', '深蓝'] },
  '金': { best: ['黑色', '蓝色', '深蓝'], same: ['白色', '银色', '灰色'], neutral: ['红色', '紫色', '粉色'], caution: ['黄色', '咖色', '棕色'], avoid: ['绿色', '青色', '墨绿'] },
  '水': { best: ['青绿色', '绿色', '青色'], same: ['黑色', '蓝色', '深蓝'], neutral: ['黄色', '咖色', '棕色'], caution: ['白色', '银色', '灰色'], avoid: ['红色', '紫色', '粉色'] }
};
const ZHI_ELEMENTS = { '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火', '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水' };
const WUXING_COLORS = { '青绿色': '#168c7e', '绿色': '#40a97b', '青色': '#217f9a', '墨绿': '#1d5e4f', '红色': '#d94c5b', '紫色': '#8b5bb1', '粉色': '#df80a8', '玫红': '#bd3f73', '黄色': '#e8b84d', '咖色': '#9a673f', '棕色': '#704629', '白色': '#eef3f8', '银色': '#b9c1ca', '灰色': '#7d8997', '黑色': '#172332', '蓝色': '#2c638c', '深蓝': '#153b68' };
const JEWELRY_MATERIALS = {
  '青绿色': '翡翠、绿松石、孔雀石、碧玉、沙弗莱石、绿碧玺、沉香、奇楠、老山檀',
  '绿色': '翡翠、祖母绿、橄榄石、绿碧玺、孔雀石、碧玉、小叶紫檀、海南黄花梨、金丝楠、崖柏',
  '青色': '海蓝宝、绿松石、天河石、蓝玉髓、托帕石、青金石',
  '墨绿': '碧玉、墨翠、孔雀石、绿发晶、蛇纹石、绿碧玺',
  '红色': '红玛瑙、红宝石、石榴石、红碧玺、南红、红尖晶石、朱砂（密封饰件）',
  '紫色': '紫水晶、紫锂辉石、紫龙晶、坦桑石、紫碧玺、堇青石',
  '粉色': '粉晶、摩根石、粉碧玺、粉色蓝宝石、草莓晶、蔷薇辉石',
  '玫红': '红碧玺、红纹石、石榴石、红尖晶石、红宝石、摩根石',
  '黄色': '黄水晶、琥珀、黄玉、金发晶、虎眼石、黄碧玺',
  '咖色': '虎眼石、茶晶、烟晶、木化石、琥珀、老山檀、小叶紫檀、海南黄花梨',
  '棕色': '沉香、奇楠、老山檀、小叶紫檀、海南黄花梨、金丝楠、崖柏、木质串珠',
  '白色': '白水晶、珍珠、月光石、白玉、白色托帕石、贝母',
  '银色': '银、铂金、白金、钯金、白色K金、钛钢',
  '灰色': '银、白金、钛钢、钯金、铂金、灰月光石',
  '黑色': '黑曜石、黑玛瑙、黑碧玺、黑尖晶石、黑青玉、黑发晶',
  '蓝色': '海蓝宝、青金石、蓝宝石、托帕石、天河石、蓝玉髓',
  '深蓝': '青金石、蓝宝石、坦桑石、堇青石、蓝晶石、蓝碧玺'
};
const JEWELRY_DESCRIPTIONS = {
  priority: [
    '让{color}作为靠近面部的点睛色，耳钉、项链或戒面选一件即可。',
    '优先选{color}的小体量单品，和衣着主色形成呼应即可。',
    '以{color}作今日亮点，避免同时叠戴多件强色首饰。',
    '从{material}中任选一项，先考虑日常佩戴的舒适度。',
    '通勤时可将{color}放在耳饰或吊坠，整体会更轻巧。',
    '把{color}留给一件主饰，其余配件用简洁金属色配合。',
    '若上衣颜色偏素，可用{color}的戒面或胸针增加焦点。',
    '优先考虑{color}的细链或小耳钉，日常佩戴更轻松。',
    '今天适合用{color}完成局部提亮，避免大面积同色堆叠。',
    '选{material}时，先看色泽是否和现有衣物容易搭配。',
    '将{color}控制在一到两处，让整体视觉更有呼吸感。',
    '适合从已有的{color}首饰中挑一件复戴，不必增加新单品。'
  ],
  secondary: [
    '{color}可作为补充色，手链、表带或小戒面都是稳妥选择。',
    '用{color}的小件呼应今日配色，正式场合也不会显得突兀。',
    '若主饰颜色已鲜明，可把{color}留给戒指或细链作层次。',
    '从{material}中挑一项与服装相近的色调，搭配会更自然。',
    '{color}适合放在细节处，避免和主饰抢夺视觉重点。',
    '可用{color}的耳饰配合中性色服装，日常不易出错。',
    '让{color}出现在腕间或领口，为整体增加一层细节。',
    '若已有主色宝石，{color}更适合做陪衬而非第二主角。',
    '选择{material}时，优先挑低饱和或透明度适中的款式。',
    '把{color}和包扣、表盘等小面积配件呼应，层次会更完整。',
    '今天可从{color}中任选一项小件，和主饰拉开轻重关系。',
    '不确定搭配时，先用{color}细链或手串做低存在感补充。'
  ],
  neutral: [
    '银白金属用于收束整体配色，搭配一件主饰即可。',
    '当衣着颜色较多时，用浅色金属简化视觉层次。',
    '可选择细链、素圈或小耳钉，让重点仍留在主色首饰上。',
    '金属光泽保持克制，和宝石色调形成干净的留白。',
    '若不确定主色搭配，先用银白色小件完成基础组合。',
    '素净的银白戒指适合与任何一件彩色主饰配合。',
    '今天可用细小金属耳钉打底，再决定是否增加彩色单品。',
    '若首饰层次较多，保留一件银白小件即可，不必重复叠加。',
    '银白色适合放在靠近肤色的位置，让整体更干净。',
    '用简约金属表链或素圈戒指，给今日搭配留出缓冲。',
    '当主色较深时，银白小件可以提供轻微的明度对比。',
    '可先从已有的银白金属首饰中挑一件，避免新增复杂配色。'
  ]
};

Page({
  data: {
    todayInfo: null,
    dailyCount: 0,
    dailyLimit: true,
    calendarStars: [],
    // 黄金角螺旋配合正弦微扰，保持自然且可复现的星点分布。
    stars: [
      { id: 1, x: 52, y: 50, size: 'small', delay: 0, duration: 3.8 },
      { id: 2, x: 44, y: 58, size: 'small', delay: -1.1, duration: 4.6 },
      { id: 3, x: 60, y: 42, size: 'large', delay: -2.4, duration: 3.5 },
      { id: 4, x: 36, y: 47, size: 'small', delay: -0.7, duration: 5.1 },
      { id: 5, x: 58, y: 66, size: 'medium', delay: -3.2, duration: 4.2 },
      { id: 6, x: 68, y: 55, size: 'medium', delay: -1.8, duration: 5.4 },
      { id: 7, x: 48, y: 32, size: 'small', delay: -2.9, duration: 4.8 },
      { id: 8, x: 30, y: 61, size: 'large', delay: -0.4, duration: 3.9 },
      { id: 9, x: 71, y: 34, size: 'small', delay: -3.6, duration: 5.2 },
      { id: 10, x: 39, y: 29, size: 'medium', delay: -1.5, duration: 4.3 },
      { id: 11, x: 24, y: 43, size: 'small', delay: -2.1, duration: 5.5 },
      { id: 12, x: 49, y: 76, size: 'small', delay: -0.9, duration: 4.7 },
      { id: 13, x: 78, y: 63, size: 'large', delay: -3.1, duration: 3.6 },
      { id: 14, x: 67, y: 23, size: 'small', delay: -1.3, duration: 5.3 },
      { id: 15, x: 29, y: 74, size: 'medium', delay: -2.6, duration: 4.1 },
      { id: 16, x: 18, y: 56, size: 'small', delay: -0.2, duration: 5.6 },
      { id: 17, x: 47, y: 17, size: 'medium', delay: -3.4, duration: 4.4 },
      { id: 18, x: 83, y: 40, size: 'large', delay: -1.7, duration: 3.7 },
      { id: 19, x: 61, y: 83, size: 'small', delay: -2.8, duration: 5 },
      { id: 20, x: 12, y: 33, size: 'medium', delay: -0.6, duration: 4.5 },
      { id: 21, x: 76, y: 80, size: 'small', delay: -3.8, duration: 5.4 },
      { id: 22, x: 91, y: 57, size: 'medium', delay: -1.9, duration: 4 },
      { id: 23, x: 73, y: 13, size: 'small', delay: -2.3, duration: 5.7 },
      { id: 24, x: 40, y: 91, size: 'medium', delay: -0.8, duration: 4.6 },
      { id: 25, x: 7, y: 68, size: 'small', delay: -3.3, duration: 5.1 }
    ],
    animationPaused: false,
    goodExpanded: false,
    avoidExpanded: false,
    wearTab: 'wear'
  },

  onLoad: function() {
    this.setData({
      stars: this.createStars(),
      calendarStars: this.createCalendarStars()
    });
    this.refreshTodayInfo();
    this.preloadPages();
  },

  createStars: function() {
    var stars = [];
    var count = 42;
    var goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (var index = 0; index < count; index++) {
      var ratio = (index + 0.5) / count;
      var angle = index * goldenAngle;
      var radius = Math.sqrt(ratio) * 45;
      var x = 50 + Math.cos(angle) * radius + Math.sin(index * 1.73) * 2.8;
      var y = 47 + Math.sin(angle) * radius * 1.38 + Math.cos(index * 1.19) * 3.6;
      var size = index % 11 === 0 ? 'large' : (index % 4 === 0 ? 'medium' : 'small');
      var delay = -(index * 0.37 % 4.8);
      var duration = 3.6 + (index * 0.61 % 2.5);

      x = Math.max(3, Math.min(97, x));
      y = Math.max(3, Math.min(97, y));
      stars.push({
        id: index,
        size: size,
        style: 'left:' + x.toFixed(2) + '%;top:' + y.toFixed(2) + '%;animation-delay:' + delay.toFixed(2) + 's;animation-duration:' + duration.toFixed(2) + 's;'
      });
    }

    return stars;
  },

  createCalendarStars: function() {
    var stars = [];
    var count = 16;
    var goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (var index = 0; index < count; index++) {
      var ratio = (index + 0.5) / count;
      var angle = index * goldenAngle;
      var radius = Math.sqrt(ratio) * 47;
      var x = 50 + Math.cos(angle) * radius;
      var y = 48 + Math.sin(angle) * radius * 0.9;
      var delay = -(index * 0.43 % 4.2);
      var duration = 3.3 + (index * 0.53 % 2.2);

      x = Math.max(4, Math.min(96, x));
      y = Math.max(6, Math.min(94, y));
      stars.push({
        id: index,
        style: 'left:' + x.toFixed(2) + '%;top:' + y.toFixed(2) + '%;animation-delay:' + delay.toFixed(2) + 's;animation-duration:' + duration.toFixed(2) + 's;'
      });
    }

    return stars;
  },

  onShow: function() {
    this.refreshTodayInfo();
    this.refreshDaily();
    this.resumeHomeMotion();
  },

  onHide: function() {
    this.pauseHomeMotion();
  },

  onResize: function() {
    if (this.data.wearTab === 'jewelry') this.updateJewelryMaterialLayout();
  },

  refreshTodayInfo: function() {
    var now = new Date();
    var todayKey = getTodayKey();
    if (this._todayInfoKey === todayKey && this.data.todayInfo) return;
    this._todayInfoKey = todayKey;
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
    var wear = this.getWuxingWear(dayGanZhi, now);

    var self = this;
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
        wear: wear,
        buildStar: almanacActions.buildStar,
        dayGod: almanacActions.dayGod
      }
    }, function() {
      if (self.data.wearTab === 'jewelry') self.updateJewelryMaterialLayout();
    });
  },

  getWuxingWear: function(dayGanZhi, date) {
    var element = ZHI_ELEMENTS[dayGanZhi.charAt(1)] || '土';
    var config = WUXING_WEAR[element];
    var today = date || new Date();
    var descriptionSeed = today.getFullYear() * 372 + (today.getMonth() + 1) * 31 + today.getDate() + dayGanZhi.charCodeAt(0) + dayGanZhi.charCodeAt(1);
    var getDescription = function(type, color, material, offset) {
      var descriptions = JEWELRY_DESCRIPTIONS[type];
      return descriptions[(descriptionSeed + offset) % descriptions.length]
        .replace('{color}', color)
        .replace('{material}', material.split('、')[0]);
    };
    var shuffleMaterials = function(material, offset) {
      var materialItems = material.split('、');
      var seed = descriptionSeed + offset * 97;
      for (var index = materialItems.length - 1; index > 0; index--) {
        seed = (seed * 9301 + 49297) % 233280;
        var swapIndex = seed % (index + 1);
        var current = materialItems[index];
        materialItems[index] = materialItems[swapIndex];
        materialItems[swapIndex] = current;
      }
      return materialItems;
    };
    var createJewelryCard = function(type, icon, title, material, color, offset) {
      var materialItems = shuffleMaterials(material, offset);
      var materialText = materialItems.join('、');
      return {
        type: type,
        icon: icon,
        title: title,
        material: materialText,
        materialOptions: materialItems.map(function(item, index) {
          return '材质：' + materialItems.slice(0, index + 1).join('、');
        }),
        displayMaterial: materialItems[0],
        desc: getDescription(type, color, materialText, offset)
      };
    };
    var tiers = [
      { label: '大吉', type: 'best', colors: config.best, desc: '当日相生色' },
      { label: '次吉', type: 'good', colors: config.same, desc: '当日同类色' },
      { label: '平平', type: 'neutral', colors: config.neutral, desc: '场景化使用' },
      { label: '慎用', type: 'caution', colors: config.caution, desc: '小面积搭配' },
      { label: '忌用', type: 'avoid', colors: config.avoid, desc: '重要场合减少大面积使用' }
    ];
    tiers.forEach(function(tier) {
      tier.text = tier.colors.join(' · ');
      tier.swatches = tier.colors.map(function(color) { return { value: WUXING_COLORS[color] }; });
    });
    var jewelryCards = [
      createJewelryCard('priority', '◆', '优先：' + config.best[0] + '小件', JEWELRY_MATERIALS[config.best[0]], config.best[0], 0),
      createJewelryCard('secondary', '●', '其次：' + config.same[0] + '色饰品', JEWELRY_MATERIALS[config.same[0]], config.same[0], 1),
      createJewelryCard('neutral', '○', '白银仅作收束', JEWELRY_MATERIALS['银色'], '银白色', 2)
    ];
    return {
      element: element,
      tiers: tiers,
      jewelryCards: jewelryCards,
      direction: ({ '木': '东方', '火': '南方', '土': '中央', '金': '西方', '水': '北方' })[element],
      directionClass: ({ '木': 'east', '火': 'south', '土': 'center', '金': 'west', '水': 'north' })[element],
      numbers: ({ '木': '3、8', '火': '2、7', '土': '5、10', '金': '4、9', '水': '1、6' })[element],
      numberList: ({ '木': ['3', '8'], '火': ['2', '7'], '土': ['5', '10'], '金': ['4', '9'], '水': ['1', '6'] })[element]
    };
  },

  switchWearTab: function(e) {
    var tab = e.currentTarget.dataset.tab;
    var self = this;
    this.setData({ wearTab: tab }, function() {
      if (tab === 'jewelry') self.updateJewelryMaterialLayout();
    });
  },

  updateJewelryMaterialLayout: function() {
    var self = this;
    var measure = function() {
      var query = wx.createSelectorQuery().in(self);
      query.selectAll('.jewelry-material').boundingClientRect();
      query.selectAll('.jewelry-material-measure').boundingClientRect();
      query.exec(function(result) {
        var containers = result[0] || [];
        var measurements = result[1] || [];
        var cards = self.data.todayInfo && self.data.todayInfo.wear && self.data.todayInfo.wear.jewelryCards;
        if (!cards || containers.length !== cards.length) return;

        var measurementIndex = 0;
        var changed = false;
        var updatedCards = cards.map(function(card, cardIndex) {
          var displayMaterial = card.displayMaterial;
          for (var optionIndex = 0; optionIndex < card.materialOptions.length; optionIndex++) {
            var rect = measurements[measurementIndex++];
            if (rect && rect.width <= containers[cardIndex].width) {
              displayMaterial = card.materialOptions[optionIndex].replace('材质：', '');
            }
          }
          if (displayMaterial !== card.displayMaterial) changed = true;
          return Object.assign({}, card, { displayMaterial: displayMaterial });
        });
        if (changed) self.setData({ 'todayInfo.wear.jewelryCards': updatedCards });
      });
    };
    if (wx.nextTick) wx.nextTick(measure);
    else setTimeout(measure, 0);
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
    var self = this;
    this._preloadTimer = setTimeout(function() {
      ['/pages/records/records', '/pages/guide/guide', '/pages/money/money', '/pages/liuren/liuren'].forEach(function(url, index) {
        setTimeout(function() {
        wx.preloadPage({ url: url, fail: function() {} });
        }, index * 120);
      });
      self._preloadTimer = null;
    }, 600);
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
