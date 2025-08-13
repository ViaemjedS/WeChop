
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

import MainLayout from '@/components/MainLayout'
import BlankLayout from '@/components/BlankLayout'

const Home = lazy(() => import('@/pages/Home'))
const Moments = lazy(() => import('@/pages/Moments'))
const Chat = lazy(() => import('@/pages/Chat'))
const Notification = lazy(() => import('@/pages/Notification'))
const Account = lazy(() => import('@/pages/Account'))
const Search = lazy(() => import('@/pages/Search'))
const Login = lazy(() => import('@/pages/Login'))
const Generate = lazy(() => import('./pages/Generate'))
const RequireAuth = lazy(() => import('./components/RequireAuth'))
function App() {
  return (
    <>      
      <Suspense fallback={<div>Loading</div>}>
        <Routes>
          {/* 主布局 */}
          <Route element={<MainLayout/>}>
            <Route path='/' element={<Navigate to="/home"/>}></Route>
            <Route path='/home' element={<Home/>}></Route>
            <Route path='/moments' element={<Moments/>}></Route>
            <Route path='/chat' element={<Chat/>}></Route>
            <Route path='/notification' element={<Notification/>}></Route>
            <Route path='/account' element={
              <RequireAuth>
                <Account/>
              </RequireAuth>
            }></Route>
          </Route> 
          <Route element={<BlankLayout/>}>
          <Route path="/search" element={<Search/>}/>
          <Route path='/login' element={<Login />}/>
          <Route path="/generate" element={<Generate/>}/>
        </Route>
        </Routes>  
      </Suspense>
    </>
  )
}

export default App
