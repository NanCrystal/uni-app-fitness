// components/form-item/form-item.ts
Component({
    options: {
        multipleSlots: true
    },
    properties: {
        formObj: {
            type: Object,
            value: {
                age: 18,
                weight: 50,
                height: 165,
                activity: 1.38,
                calorieDeficit: 300
            }
        }
    },
    data: {
        itemData: {
            brm: 1000,//基础代谢
            dailyExpend: 1200,//每日消耗
            dailyIntake: 1000,//每日摄入
        },
        energy: {
            carbohydrate: 60,
            protein: 20,
            fat: 20
        }

    },
    methods: {
        onInputAge(e: any) {
            console.log('e', e);

        }
    }
})
