import { create } from 'zustand';

// 导入mock数据（如果有的话）
// import { posts as mockPosts } from '@/mock/data';

export const useMomentStore = create((set) => ({
  // 帖子列表状态
  posts: [
    // 这里可以放初始的帖子数据，或者从mock/api获取
    {
      id: 1,
      userId: 1001,
      content: "食品安全很重要，大家要注意饮食卫生！",
      image: "https://ai-public.mastergo.com/ai/img_res/36ebdb15b0375cc631ddba54441208e2.jpg",
      likeCount: 24,
      commentCount: 8,
      avatar: "https://ai-public.mastergo.com/ai/img_res/8b46f604771137bd10808dfc485feaa0.jpg",
      nickname: "食品安全评论家",
      time: "2小时前",
    },
    {
      id: 2,
      userId: 1002,
      content: "今天去了一家很棒的餐厅，推荐给大家！",
      image: "https://ai-public.mastergo.com/ai/img_res/17278a2ae838f88fea6ac0b1d960ca10.jpg",
      likeCount: 42,
      commentCount: 15,
      avatar: "https://ai-public.mastergo.com/ai/img_res/ded596859aa8f40fd6ed2d0d2f1fcbcc.jpg",
      nickname: "美食探险家",
      time: "5小时前",
    },
    {
      id: 3,
      userId: 1003,
      content: "周末和朋友一起制作了创意寿司卷，搭配新鲜三文鱼和牛油果，不仅美味可口，还很有趣。大家也可以在家尝试哦！",
      image: "https://ai-public.mastergo.com/ai/img_res/b814a3675617b3137b86cd1e0c2393af.jpg",
      likeCount: 384,
      commentCount: 20,
      avatar: "https://ai-public.mastergo.com/ai/img_res/cc555dd164329fbe10f01cc36b6ace04.jpg",
      nickname: "烹饪达人",
      time: "1小时前",
    },
  ],

  // 添加新帖子的方法
  addPost: (newPost) => set((state) => ({
    posts: [newPost, ...state.posts]
  })),

  // 点赞帖子的方法
  likePost: (postId) => set((state) => ({
    posts: state.posts.map((post) =>
      post.id === postId ? { ...post, likeCount: post.likeCount + 1 } : post
    )
  })),

  // 初始化帖子数据的方法（从API或mock加载）
  initPosts: (posts) => set({
    posts
  })
}));