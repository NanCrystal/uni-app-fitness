// components/button/index.js
Component({
  options: {
    multipleSlots: true // 在组件定义时的选项中启用多slot支持
  },
  /**
   * 组件的属性列表
   */
  properties: {
    title: {
      type: String,
      value: '登入'
    },
    extClass: {
      type: String,
      value: ''
    },
    click: {
      // 返回Promise的函数
      type: null,
      // type: Function 等价 null
      value: null
    },
    top: {
      type: Number,
      value: 32
    },
    type: {
      type: String,
      value: 'primary'
    },
    width: {
      type: String,
      value: '100%'
    },
    disable: {
      type: Boolean,
      value: false
    },
    loading: {
      type: Boolean,
      value: false
    }
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  /**
   * 组件的方法列表
   */
  methods: {
    click() {
      if (this.properties.disable) return
      this.triggerEvent('onClick');
    }
  }
})