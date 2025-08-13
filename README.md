# 众筷监 (wechop)

## 技术栈
- React 全家桶
    - React 组件开发
        组件的封装
        第三方组件库
        受控组件和非受控组件
        hooks编程 自定义hooks
    - React-Router-DOM
        SPA(单页应用)
        路由守卫
        懒加载
    - Zustand
- mock 接口
- axios 请求拦截和代理
- jwt 登录
- module css
- vite 配置
- 性能优化
    防抖节流
    usecallback useMemo...
- LLM
    - chat
    - 生图
    - 语音
    - coze 工作流 调用
    - 流式输出
- 移动端适配
    rem
- 单例模式 设计模式的理解
- git提交
- TailwindCSS

## 项目的架构
- mock
- src
    - components
    - api
    - store
    - pages
    - llm
    - hooks
    - utils
    - styles

## 开发前的准备
- 安装的包
    react-router-dom
    zustand
    axios
    react-vant  UI组件库
    @react-vant/icons 图标库
    lib-flexible    移动端适配
    mockjs  生成随机数据
    mitt    跨组件通信
    react-transition-group 过渡动画
    tailwindcss 
    @vite/tailwindcss
    开发期间的依赖
    postcss-pxtorem 自动转换rem
    vite-plugin-mock
    jsonwebtoken
    jwt
- vite 配置
    - alias
    - mock
    - .env.local
    llm apiKey
    - user-scalable=no
    - css 预处理
        index.css reset
        App.css 全局通用样式
        module.css 模块化样式
    - 移动端适配 rem
        用相对单位rem
        不同设备要体验一致
        不同尺寸手机 等比例缩放
- lib-flexible
    阿里开源
    设置html fontSize = window innerWidth / 10

## 功能模块
- UI 组件库
    - react-vant 第三方组件库
- 配置路由及懒加载
    - 懒加载
## 项目亮点和难点


## 项目迭代————完成事项表
- 基础项目构建   (完成)
- 首页页面 
    - 添加首页搜索框    (完成)
    - 暂时移除页面切换动画 (完成)
    - 让首页搜索框和搜索页面搜索框样式不一  (完成)
    - 添加轮播图    (完成)
    - 添加瀑布流    (完成)
    - 添加一个选择地区的功能，选择一个地区生成新的瀑布流    (完成)
    - 右上角添加登录，点击登录跳转到登录页面    (完成)
    - 使用懒加载加载各个组件    (完成)
    - 当登录成功时，把登录字换成头像    (完成)
    - 修复当点击头像，跳转到account页面时，地方tabbar对应的account样式无变化    (完成 )
- 完成搜索页面 
    - 完成搜索基本功能  (完成)
    - 优化搜索框样式    (完成)
    - 解决搜索列表样式问题  (完成) 
    - 给搜索框添加搜索按钮，并实现搜索历史功能  (完成)
    - 给每个搜索历史的item长按可删除单个item    (完成)
    - 给热门推荐添加一些提升用户观感的图标和样式    (完成)
    - 优化可能造成的内存泄漏问题    (完成)
    - 将搜索框，搜索列表，热门推荐打包成组件    (完成)
    - 使用懒加载和usememo，memo优化     (完成)
    - 修复在搜索页面上刷新一下就跳到另一个页面了    (完成)
    - 给搜索页面添加骨架屏  ()
- 登录页面 
    - 添加路由守卫以及jwt，当跳转到account页面时，自动跳转到login页面  (完成)
    - 完善简易的登录页面，页面只需模拟登录过程  (完成)
    - 模拟用户名为admin,密码为123456时，生成token，存储于localStage,时效1天，1天内无需再次登录。    (完成)
- 账户界面  
    - 使用react-vant组件库搭建基本的账户界面    (完成)
    - 添加一个退出登录的按钮，按钮为红色，字体为白色，位于底部，但在tabbar上方 (完成)
    - 点击退出按钮多一层确认是否退出登入，当点击是，返回到首页  ()
    - 完成上传头像功能  ()
    - 完成AI生成头像功能    ()
- AI助手页面    
    - 编写llm以及chat页面   (完成)
    - 确保inputArea始终在tabar上方，不被遮住    (完成)
    - 给界面添加头像和名字    (完成)
    - 修复点击enter也可以发送消息   (完成)
    - 给module添加一个初始人设和一些规则规范    (完成) 

- 筷圈页面
    - 完成论坛基本页面构造  (完成)
    - 把头像设置为用户的头像    (完成)
    - 完成可以分享自己的想法到筷圈  (完成)
    - 给全部，关注，最新，热门，来切换排列方式  (完成)
- 通知页面
    - 构建页面的基本结构   (完成)
    