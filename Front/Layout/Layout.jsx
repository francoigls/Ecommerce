import Navbar from '../Components/NavBar/NavBar'
import { Outlet } from 'react-router-dom'
const Layout = () => {
    return (
        <div className="w-full max-w-[1000px] mx-auto px-6 pb-10">
            <Navbar />

            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Layout
