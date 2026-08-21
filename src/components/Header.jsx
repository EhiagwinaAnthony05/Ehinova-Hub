import {Link } from 'react-router-dom';
import { LogIn, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import Brand from './Brand';
import {useAuth} from '../context/AuthContext'
import './Header.css';


const navItems = [
    ['Templates', '/#templates'],
    ['Categories', '/#categories'],
    ['Licensing', '/#licensing'],   
    ['Why Ehinova', '/#why-us'],
    ['Support', '/#support'], 
];



export default function Header({cartCount, menuOpen, setMenuOpen, openCart}) {
    const { user } = useAuth();
    return (
        <header className="site-header">
             <div className="container nav-shell">
                <Brand />
                <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
                    {navItems.map(([label, to]) => (
                        <Link key={label} to={to} onClick={() => setMenuOpen(false)}>{label}</Link>
                    ))}
                    <Link className="mobile-auth-link" to={user ? 'account' : '/login'} onClick={() => setMenuOpen(false)}>
                    {user ? `Hi, ${user.name.split(' ')[0]}` : 'Log in'}
                    </Link>
                    {!user && <Link className="mobile-auth-link mobile-signup-link" to="/register" onClick={() => setMenuOpen(false)}>Sign up</Link>}
                    {!user && <Link className="mobile-auth-link" to="/logout" onClick={() => setMenuOpen(false)}>Log out</Link>}
                </nav>
                <div className="nav-actions">
                    <Link className="icon-button desktop-only" to="/#templates" aria-label="Search templates">
                        <Search size={19} />
                    </Link>
                    <Link
                       className="icon-button desktop-only"
                       to={user ? '/account' : '/login'}
                       aria-label={user ? 'Open account' : 'Log in'}
                       title={user ? `Account: ${user.name}`: 'Log in'}
                       >
                        {user ? <UserRound size={19}/> : <LogIn size={19}/>} 
                    </Link>
                    <button className="cart-button" onClick={openCart} aria-label={`Open cart with ${cartCount} items`}>
                        <ShoppingBag size={19} />
                        <span>Cart</span>
                        <b>{cartCount}</b>
                    </button>
                    <button
                        className="menu-button"
                        onClick={() => setMenuOpen((current) => !current)}
                        aria-label="Toggle navigation"
                        >
                            {menuOpen ? <X size={22} /> : <Menu size={22}/>}
                    </button>
                </div>
             </div>
        </header>
    )
}

