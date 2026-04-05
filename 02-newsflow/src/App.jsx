import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import Authors from './pages/Authors'
import UserProfile from './pages/UserProfile'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/users" element={<Authors />} />
        <Route path="/user/:id" element={<UserProfile />} />
      </Routes>
    </>
  )
}
