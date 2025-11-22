import React from 'react';
import { useLocation } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import './Nav.scss'
const Nav = (props) => {
    const location = useLocation();
    const session = sessionStorage.getItem('account');

    if (!session || location.pathname === '/login' || location.pathname === '/register') { 
        return null;
    }
    return (
        <div className="topnav">
            <NavLink to = "/" exact>Home</NavLink>
            <NavLink to="/news">News</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/about">About</NavLink>
        </div>
        
    );
};

export default Nav;


