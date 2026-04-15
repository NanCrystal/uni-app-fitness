// components/tab-select/index.js
Component({
    /**
     * 组件的属性列表
     */
    properties: {
        list: {
            type: Array,
            value: [],
        },
        activedTab: {
            type: Number,
            value: 0
        }
    },

    /**
     * 组件的初始数据
     */
    data: {
        select: 0
    },

    /**
     * 组件的方法列表
     */
    methods: {
        handleTabSelect(e) {
            const {
                index
            } = e.currentTarget.dataset;
            // this.setData({
            //     select: index
            // })
            
            this.triggerEvent('onTab', index);

        }
    }
})