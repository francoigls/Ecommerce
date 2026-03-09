import Home from '../Pages/Home.jsx'
import { Routes, Route } from 'react-router'
import Layout from '../Layout/Layout.jsx'
import Register from '../Pages/Register.jsx'
import Login from '../Pages/Login.jsx'
import { UserContextProvider } from '../Context/UserContext.jsx'
import { Toaster } from 'react-hot-toast'
function App() {
    return (
        <>
            {' '}
            <UserContextProvider>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />}></Route>
                        <Route path="/register" element={<Register />}></Route>
                        <Route path="/login" element={<Login />}></Route>
                    </Route>
                </Routes>
                <Toaster />
            </UserContextProvider>
        </>
    )
}

export default App
