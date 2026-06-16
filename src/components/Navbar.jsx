import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, NavLink, Outlet } from 'react-router-dom';

const NavbarComponent = () => {
    return (
        <>
            <Navbar expand="md" className="app-navbar" sticky="top">
                <Navbar.Brand>
                    <Link to="/" className="craftcv-logo text-decoration-none">
                        <img src="/craftcv-icon.svg" alt="" className="craftcv-logo-icon" width="32" height="32" />
                        <span className="craftcv-logo-text">
                            Craft<span>Cv</span>
                        </span>
                    </Link>
                </Navbar.Brand>

                <Nav className="ms-auto align-items-center gap-1">
                    <NavLink to="/" end className="app-nav-link mx-1">Home</NavLink>
                    <NavLink to="/details" className="app-nav-link mx-1">Build Resume</NavLink>
                    <NavLink to="/about" className="app-nav-link mx-1">About</NavLink>
                </Nav>
            </Navbar>
            <Outlet />
        </>
    )
}

export default NavbarComponent;
