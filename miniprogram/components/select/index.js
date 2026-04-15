// Select.js
Component({
    data: {
      dropdownVisible: false,
      options: ['Option 1', 'Option 2', 'Option 3'], // 下拉框选项数据
      selectedValue: '请选择', // 当前选中的值
    },
    methods: {
      toggleDropdown() {
        this.setData({
          dropdownVisible: !this.data.dropdownVisible,
        });
      },
      selectOption(event) {
        const { index } = event.currentTarget.dataset;
        const selectedValue = this.data.options[index];
        this.setData({
          selectedValue,
          dropdownVisible: false,
        });
        // 触发选中事件，可以在这里调用自定义事件向父组件传递选中的值
        this.triggerEvent('select', { value: selectedValue });
      },
    },
  });
  