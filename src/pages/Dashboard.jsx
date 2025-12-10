import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Dashboard = () => {
    const usuario = JSON.parse(localStorage.getItem('usuario')) || { nombre: 'Usuario' };

    // Componente de Tarjeta reutilizable para no repetir código
    const TarjetaMenu = ({ titulo, icono, color, link, desc }) => (
        <div className="col-md-3 mb-4">
            <div className={`card text-white bg-${color} h-100 shadow hover-effect`}>
                <div className="card-body text-center">
                    <h1 className="display-4"><i className={`bi bi-${icono}`}></i></h1>
                    <h5 className="card-title mt-2">{titulo}</h5>
                    <p className="card-text small">{desc}</p>
                    <Link to={link} className="btn btn-light btn-sm w-100 mt-2 text-uppercase fw-bold">
                        Ingresar
                    </Link>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <div className="alert alert-light border shadow-sm mb-4">
                    <h4>👋 Hola, {usuario.nombre}</h4>
                    <p className="mb-0 text-muted">Bienvenido al sistema de control DarkKitchen Hub.</p>
                </div>

                <h5 className="text-muted mb-3">Módulo Administrativo (Participante A)</h5>
                <div className="row">
                    <TarjetaMenu titulo="Productos" icono="box-seam" color="primary" link="/admin/productos" desc="Gestionar hamburguesas y bebidas" />
                    <TarjetaMenu titulo="Categorías" icono="tags" color="info" link="/admin/categorias" desc="Clasificación del menú" />
                    <TarjetaMenu titulo="Proveedores" icono="truck" color="dark" link="/admin/proveedores" desc="Directorio de abastecimiento" />
                    <TarjetaMenu titulo="Insumos" icono="basket" color="secondary" link="/admin/insumos" desc="Control de stock materia prima" />
                </div>

                <h5 className="text-muted mb-3 mt-4">Módulo Operaciones (Participante B)</h5>
                <div className="row">
                    <TarjetaMenu titulo="Pedidos" icono="receipt" color="warning" link="/operaciones/pedidos" desc="Kanban en tiempo real" />
                    <TarjetaMenu titulo="Clientes" icono="people" color="success" link="/operaciones/clientes" desc="Base de datos CRM" />
                    <TarjetaMenu titulo="Repartidores" icono="scooter" color="danger" link="/operaciones/repartidores" desc="Gestión de flota" />
                    {/* Tarjeta extra para completar el diseño */}
                    <div className="col-md-3 mb-4">
                        <div className="card border-0 h-100 d-flex align-items-center justify-content-center bg-light">
                            <span className="text-muted">Más módulos pronto...</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;