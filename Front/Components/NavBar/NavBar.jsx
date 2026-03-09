import Cart from './Cart.jsx'
import AuthButtons from './AuthButtons.jsx'
import UserDropDown from './UserDropDown.jsx'
import { useUser } from '../../Context/UserContext.jsx'
const Navbar = () => {
    const { loading, userInfo } = useUser()

    return (
        <header>
            <AuthButtons />
            <nav className="navbar bg-base-100 shadow-sm lg:rounded-box w-full px-5">
                <div className="navbar-start">
                    <a className="btn btn-ghost text-xl" href="/">
                        Entre vos y yo
                    </a>
                </div>

                <div className="navbar-end gap-3">
                    {userInfo?.isAdmin && (
                        <a className="btn btn-primary">Dashboard</a>
                    )}
                    <Cart />
                    {!loading && userInfo?.username && <UserDropDown />}
                </div>
            </nav>
        </header>
    )
}

export default Navbar
