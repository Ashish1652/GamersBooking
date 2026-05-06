





import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LoginContext } from '../../context/LoginContext';
import logo from '../../images/gamers-loopland-logo.png';

export default function AdminNavbar() {
    let { isLogin, setIsLogin, setUserId } = useContext(LoginContext);
    let navigate = useNavigate()

    return (
        <div
            style={{
                width: '240px',
                height: '100vh',
                background: 'linear-gradient(180deg, #0d0d0d, #1a1a1a)', // Deep dark gradient
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                padding: '20px',
                position: 'fixed',
                left: 0,
                top: 0,
                boxShadow: '2px 0 10px rgba(0,0,0,0.6)' // stronger shadow for dark theme
            }}
        >

            {/* Logo */}
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <NavLink to={'dashboard'}>
                    <img
                        src={logo}
                        alt='GamersLoopland'
                        width={80}
                        style={{ borderRadius: '8px' }}
                    />
                </NavLink>
                <h4 style={{ marginTop: '10px', fontWeight: 'bold' }}>
                    Gamers Loopland
                </h4>
            </div>

            {/* Menu */}
            <ul style={{ listStyle: 'none', padding: 0, flex: 1 }}>
                <li>
                    <NavLink
                        className="nav-links"
                        style={linkStyle}
                        to={'addSystems'}
                    >
                        Add Systems
                    </NavLink>
                </li>
                <li>
                    <NavLink className="nav-links" style={linkStyle} to={'allBookings'}>
                        Show Bookings
                    </NavLink>
                </li>
                {/* {/* <li>
                    <NavLink className="nav-links" style={linkStyle} to={''}>
                        Events
                    </NavLink>
                </li> */}
                <li>
                    <NavLink className="nav-links" style={linkStyle} to={'dashboard'}>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink className="nav-links" style={linkStyle} to={'dashboard'}>
                        Contact
                    </NavLink>
                </li>
                <li>
                    <a className="nav-links" style={linkStyle} href="#">
                        Pricing
                    </a>
                </li> 
            </ul>

            {/* Auth buttons */}
            <div>
                

                
                    <NavLink
                        className="nav-links"
                        style={linkStyle}
                        onClick={() => {
                            setIsLogin(false);
                            setUserId(null);
                            navigate('/')
                        }}>
                        Logout
                    </NavLink>
                
            </div>
        </div>
    );
}

// Common style for links
const linkStyle = {
    display: 'block',
    padding: '12px 15px',
    margin: '5px 0',
    borderRadius: '8px',
    color: '#fff',
    textDecoration: 'none',
    background: 'none',
    transition: 'all 0.3s ease',
    fontWeight: '500'
};

// Add hover effect
// const styleSheet = document.createElement('style');
// styleSheet.innerHTML = `
//     .nav-links:hover {
//     background-color: rgba(255,255,255,0.1);
//     transform: translateX(5px);
// }

// .nav-links.active {
//     background-color: rgba(255,255,255,0.15);
// }
// `;
// document.head.appendChild(styleSheet);
