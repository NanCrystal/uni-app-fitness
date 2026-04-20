// components/form-item/form-item.ts
const createEmptyForm = () => ({
  age: null,
  gender: null,
  weight: null,
  height: null,
  activity: null,
  calorieDeficit: null,
  calorieSurplus: null,
});

Component({
  options: {
    multipleSlots: true
  },
  properties: {
    formObj: {
      type: Object,
      value: createEmptyForm()
    },
    activedTab: {
      type: Number,
      value: 0,
      observer(this: any, newTab: number, oldTab: number) {
        this.handleTabChange(newTab, oldTab);
      }
    }
  },
  data: {
    formObj: createEmptyForm(),
    tabFormCache: {
      0: createEmptyForm(),
      1: createEmptyForm(),
    },
    currentTab: 0,
    itemData: {
      brm: 0,
      dailyExpend: 0,
      dailyIntake: 0,
    },
    energy: {
      carbohydrate: 0,
      protein: 0,
      fat: 0
    },
    defaultUpEnergy: {
      carbohydrate: 60,
      protein: 20,
      fat: 20
    },
    defaultDownEnergy: {
      carbohydrate: 45,
      protein: 30,
      fat: 25
    },
    genderArray: [{
      value: 1,
      name: '男',
      color: '#FFFFFF',
    },
    {
      value: 2,
      name: '女',
      color: '#FFFFFF',
    }],
    activeArray: [{
      value: 1,
      name: '1.2',
      color: '#FFFFFF',
      subname: '静坐少动(很少运动或不运动)',
    },
    {
      value: 2,
      name: '1.68',
      color: '#FFFFFF',
      subname: '轻度运动(轻度运动/运动1-3天/周)',
    },
    {
      value: 3,
      name: '1.55',
      color: '#FFFFFF',
      subname: '中度运动(中度运动/运动3-5天/周)',
    },
    {
      value: 4,
      name: '1.73',
      color: '#FFFFFF',
      subname: '非常活跃(剧烈运动/运动6-7天/周)',
    }
    ],
    objectArray: [],
    isShowSelect: false,
    sheetTitle: '',
    currentSelectType: '',
  },
  lifetimes: {
    attached(this: any) {
      const initialTab = this.data.activedTab || 0;
      this.setData({
        currentTab: initialTab,
        formObj: { ...createEmptyForm() }
      }, () => {
        this.calculateResult();
      });
    }
  },
  methods: {
    clickInfo() {
      wx.showModal({
        title: '活动系数说明',
        content: '活动系数用于计算每日总能量消耗，根据你的日常活动量选择对应数值。',
        showCancel: false,
        confirmText: '知道了'
      });
    },

    normalizeNumber(value: string | number | null) {
      if (value === '' || value === null || value === undefined) {
        return null;
      }

      const result = Number(value);
      return Number.isNaN(result) ? null : result;
    },

    roundValue(value: number, digits = 0) {
      const factor = Math.pow(10, digits);
      return Math.round(value * factor) / factor;
    },

    getCurrentTabForm(this: any) {
      return { ...this.data.formObj };
    },

    saveCurrentTabForm(this: any) {
      const currentTab = this.data.currentTab;
      this.setData({
        [`tabFormCache.${currentTab}`]: this.getCurrentTabForm()
      });
    },

    loadTabForm(this: any, tab: number, callback?: () => void) {
      const cache = this.data.tabFormCache[tab] || createEmptyForm();
      this.setData({
        currentTab: tab,
        formObj: { ...createEmptyForm(), ...cache }
      }, () => {
        this.calculateResult();
        callback && callback();
      });
    },

    handleTabChange(this: any, newTab: number, oldTab: number) {
      if (typeof oldTab === 'number' && newTab !== oldTab) {
        this.saveCurrentTabForm();
      }
      this.loadTabForm(newTab);
    },

    resetResult(this: any) {
      this.setData({
        itemData: {
          brm: 0,
          dailyExpend: 0,
          dailyIntake: 0,
        },
        energy: {
          carbohydrate: 0,
          protein: 0,
          fat: 0,
        }
      });
    },

    calculateResult(this: any) {
      const { formObj, activedTab, defaultUpEnergy, defaultDownEnergy } = this.data;
      const age = this.normalizeNumber(formObj.age);
      const weight = this.normalizeNumber(formObj.weight);
      const height = this.normalizeNumber(formObj.height);
      const activity = this.normalizeNumber(formObj.activity);
      const calorieDeficit = this.normalizeNumber(formObj.calorieDeficit) || 0;
      const calorieSurplus = this.normalizeNumber(formObj.calorieSurplus) || 0;

      if (!age || !weight || !height || !activity || !formObj.gender) {
        this.resetResult();
        return;
      }

      const brmBase = 10 * weight + 6.25 * height - 5 * age;
      const brm = formObj.gender === '男' ? brmBase + 5 : brmBase - 160;
      const dailyExpend = brm * activity;
      const dailyIntakeBase = activedTab === 0 ? dailyExpend + calorieSurplus : dailyExpend - calorieDeficit;
      const dailyIntake = Math.max(dailyIntakeBase, 0);
      const energyRatio = activedTab === 0 ? defaultUpEnergy : defaultDownEnergy;

      this.setData({
        itemData: {
          brm: this.roundValue(brm),
          dailyExpend: this.roundValue(dailyExpend),
          dailyIntake: this.roundValue(dailyIntake),
        },
        energy: {
          carbohydrate: this.roundValue(dailyIntake * energyRatio.carbohydrate / 100 / 4, 1),
          protein: this.roundValue(dailyIntake * energyRatio.protein / 100 / 4, 1),
          fat: this.roundValue(dailyIntake * energyRatio.fat / 100 / 9, 1),
        }
      });
    },

    updateFormValue(this: any, field: string, value: string) {
      const nextValue = this.normalizeNumber(value);
      const currentTab = this.data.currentTab;
      const updateData: Record<string, string | number | null> = {};
      updateData[`formObj.${field}`] = nextValue;
      updateData[`tabFormCache.${currentTab}.${field}`] = nextValue;

      this.setData(updateData, () => {
        this.calculateResult();
      });
    },

    clearCurrentTab(this: any) {
      const currentTab = this.data.currentTab;
      const emptyForm = createEmptyForm();

      this.setData({
        formObj: { ...emptyForm },
        [`tabFormCache.${currentTab}`]: { ...emptyForm }
      }, () => {
        this.calculateResult();
      });
    },

    onInputAge(this: any, e: any) {
      this.updateFormValue('age', e.detail.value);
    },

    onInputWeight(this: any, e: any) {
      this.updateFormValue('weight', e.detail.value);
    },

    onInputHeight(this: any, e: any) {
      this.updateFormValue('height', e.detail.value);
    },

    onInputCalorieDeficit(this: any, e: any) {
      this.updateFormValue('calorieDeficit', e.detail.value);
    },

    onInputCalorieSurplus(this: any, e: any) {
      this.updateFormValue('calorieSurplus', e.detail.value);
    },

    onSelect(this: any) {
      this.setData({
        isShowSelect: true,
        sheetTitle: '选择性别',
        currentSelectType: 'gender',
        objectArray: this.data.genderArray
      });
    },

    onSelectActivity(this: any) {
      this.setData({
        isShowSelect: true,
        sheetTitle: '选择活动系数',
        currentSelectType: 'activity',
        objectArray: this.data.activeArray
      });
    },

    onActionSelect(this: any, event: any) {
      const selectedItem = event.detail;
      const currentTab = this.data.currentTab;
      const updateData: Record<string, string | number | null | boolean> = {
        isShowSelect: false,
        sheetTitle: '',
        currentSelectType: '',
      };

      if (this.data.currentSelectType === 'gender') {
        updateData['formObj.gender'] = selectedItem.name;
        updateData[`tabFormCache.${currentTab}.gender`] = selectedItem.name;
      } else {
        const activityValue = this.normalizeNumber(selectedItem.name);
        updateData['formObj.activity'] = activityValue;
        updateData[`tabFormCache.${currentTab}.activity`] = activityValue;
      }

      this.setData(updateData, () => {
        this.calculateResult();
      });
    },

    onCancel(this: any) {
      this.setData({
        isShowSelect: false,
        sheetTitle: '',
        currentSelectType: '',
      });
    },
  }
})


