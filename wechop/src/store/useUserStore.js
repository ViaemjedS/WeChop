import {
    create
} from 'zustand'

import {
    doLogin
} from '@/api/user'

export const useUserStore = create(set => ({
    user: null,
    isLogin: !!localStorage.getItem('token'),
    userInfo: {
        nickname: "admin",
        level: "2",
        slogan: "食品安全，用户放心",
        avatar: "/imgs/默认头像.png",
    },

    login: async({username="", password=""}) => {
        try {
            const res = await doLogin({username, password});
            const {token, data: user} = res;
            localStorage.setItem('token', token);
            set({
                user,
                isLogin: true,
                userInfo: {
                    ...user,
                    avatar: user.avatar || "/imgs/默认头像.png"
                }
            });
        } catch (error) {
            throw new Error(error.message || '登录失败');
        }
    },
    logout: () => {
        localStorage.removeItem('token');
        set({
            user: null,
            isLogin: false,
            userInfo: {
                nickname: "admin",
                level: "2",
                slogan: "食品安全，用户放心",
                avatar: "/imgs/默认头像.png",
            }
        })
    },
    // 更新用户头像
    updateAvatar: (newAvatar) => {
        set(state => ({
            userInfo: {
                ...state.userInfo,
                avatar: newAvatar
            }
        }))
    },
    initUser: () => {
        const token = localStorage.getItem('token');
        if (token) {
            set({
                isLogin: true
            });
        }
    }
}))