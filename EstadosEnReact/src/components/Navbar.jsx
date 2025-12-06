import { Link, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();
    const rutaActiva = (path) => location.pathname === path;
    return (
        <nav className='navbar'>
            <div className='navbar-brand'>
                <a href="/" className='volver-index'>Selecciona un ejercicio</a>
            </div>
            <div className='navbar-links'>
                <Link to="/estado-con-array" className={`navbar-link ${rutaActiva('/estado-con-array') ? 'navbar-link-active' : ""}`}>
                    Estado con Array
                </Link>
                <Link to="/jugando-al-euromillon" className={`navbar-link ${rutaActiva('/jugando-al-euromillon') ? 'navbar-link-active' : ""}`}>
                    Jugando al Euromillón
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;