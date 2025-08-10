import { useEffect } from "react"
import useTitle from '@/hooks/useTitle'
import { useState } from "react"
const Account = () => {
    useEffect(() => {
        useTitle('我的')
    })
    const [userInfo, setUserInfo] = useState({
        nickname: 'admin',
        level: '2',
        slogan: '食品安全，用户放心',
        avatar: ''
    })
    return (
        <>
            Account
        </>
    )
}

export default Account