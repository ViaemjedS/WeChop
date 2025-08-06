 export default {
  plugins: {
    "postcss-pxtorem": {
      rootValue: 75, // 以 iPhone6 为参考，1rem = 75px
      propList: ['*'], // 所有属性都转换
      selectorBlackList: [], // 不进行转换的选择器
      replace: true, // 是否直接替换px为rem
      mediaQuery: false, // 是否在媒体查询中也进行转换
      minPixelValue: 0, // 小于等于0px的不转换
      exclude: /node_modules/i, // 排除 node_modules 中的文件
    },
  },
}