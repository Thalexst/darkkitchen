import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const salir = () => { localStorage.clear(); navigate('/'); };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/dashboard">
                    <i className="bi bi-box-seam me-2"></i>DarkKitchen Hub
                </Link>
                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav me-auto">
                        {/* Clases del Participante 1 */}
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Administración</a>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/admin/productos">Productos</Link></li>
                                <li><Link className="dropdown-item" to="/admin/proveedores">Proveedores</Link></li>
                            </ul>
                        </li>
                        {/* Clases del Participante 2 */}
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Operaciones</a>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/operaciones/pedidos">Pedidos</Link></li>
                                <li><Link className="dropdown-item" to="/operaciones/clientes">Clientes</Link></li>
                            </ul>
                        </li>
                    </ul>
                    <button onClick={salir} className="btn btn-danger btn-sm">Salir</button>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;