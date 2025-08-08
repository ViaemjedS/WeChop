
import './App.css'
import { 
  Suspense,
  lazy,
 } from 'react'
import { 
  Routes, 
  Route,
  Navigate,
} from 'react-router-dom'
import { TransitionGroup, CSSTransition } from 'react-transition-group'

import MainLayout from '@/components/MainLayout'
import BlankLayout from '@/components/BlankLayout'

const Home = lazy(() => import('@/pages/Home'))
const Moments = lazy(() => import('@/pages/Moments'))
const Chat = lazy(() => import('@/pages/Chat'))
const Notification = lazy(() => import('@/pages/Notification'))
const Account = lazy(() => import('@/pages/Account'))
const Search = lazy(() => import('@/pages/Search'))
function App() {
  return (
    <>      
          <Routes>
            {/* 主布局 */}
            <Route element={<MainLayout/>}>
              <Route path='/' element={<Navigate to="/home"/>}></Route>
              <Route path='/home' element={<Home/>}></Route>
              <Route path='/moments' element={<Moments/>}></Route>
              <Route path='/chat' element={<Chat/>}></Route>
              <Route path='/notification' element={<Notification/>}></Route>
              <Route path='/account' element={<Account/>}></Route>
            </Route> 

            <Route element={<BlankLayout/>}>
            <Route path="/search" element={<Search/>}/>
          </Route>
          </Routes>  
    </>
  )
}

export default App
