import{
    create 
} from 'zustand'
import{
    getSuggestList,
    getHotList
} from '@/api/search';

const useSearchStore=create((set,get)=>{
    const searchHistory = JSON.parse(localStorage.getItem('searchHistory')) || [];
    return{
        searchHistory,
        suggestList:[], // suggest 返回list
        hotList:[], // 热门搜索 
        setSuggestList: async(keyword)=>{
            const res = await getSuggestList(keyword);
            set({
                suggestList: res.data
            })
        },
        setHotList: async ()=>{
            const res = await getHotList();
            set({
                hotList:res.data
            })
        },
        // 添加保存搜索历史的方法
        addSearchHistory: (keyword)=>{
            if(!keyword.trim()) return;
            
            let history = get().searchHistory;
            // 避免重复添加
            if(history.includes(keyword)){
                // 移除已存在的，然后添加到开头
                history = history.filter(item => item !== keyword);
            }
            // 限制最多10条历史记录
            if(history.length >= 10){
                history.pop();
            }
            // 添加到开头
            history.unshift(keyword);
            // 保存到localStorage
            localStorage.setItem('searchHistory', JSON.stringify(history));
            // 更新状态
            set({searchHistory: history});
        },
        // 删除单个搜索历史项
        deleteSearchHistoryItem: (keyword)=>{
            let history = get().searchHistory;
            // 过滤掉要删除的关键字
            history = history.filter(item => item !== keyword);
            // 更新localStorage
            localStorage.setItem('searchHistory', JSON.stringify(history));
            // 更新状态
            set({searchHistory: history});
        },
        // 清除搜索历史
        clearSearchHistory: ()=>{
            localStorage.removeItem('searchHistory');
            set({searchHistory: []});
        }
    }
})

export default useSearchStore;