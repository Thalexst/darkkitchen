import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const Tienda = () => {
    const [productos, setProductos] = useState([]);
    const [carrito, setCarrito] = useState([]);
    const [cliente, setCliente] = useState({ nombre: '', telefono: '', direccion: '' });
    const navigate = useNavigate();

    // Cargar productos al iniciar
    useEffect(() => {
        api.get('/productos').then(res => setProductos(res.data));
    }, []);

    // Agregar al carrito
    const agregar = (prod) => {
        const existe = carrito.find(x => x.id === prod.id);
        if (existe) {
            setCarrito(carrito.map(x => x.id === prod.id ? { ...x, cantidad: x.cantidad + 1 } : x));
        } else {
            setCarrito([...carrito, { ...prod, cantidad: 1 }]);
        }
    };

    // Calcular Total
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

    // ENVIAR PEDIDO (Aquí ocurre la magia)
    const confirmarPedido = async (e) => {
        e.preventDefault();
        if (carrito.length === 0) return alert("El carrito está vacío");

        try {
            // 1. Crear o Buscar al Cliente (Simplificado: Creamos el pedido con los datos directos)
            // Para efectos prácticos y rápidos, guardaremos los datos del cliente dentro del objeto pedido 
            // o simularemos que el cliente ya existe. 

            // Creamos el objeto PEDIDO
            const nuevoPedido = {
                fecha: new Date().toLocaleDateString(),
                hora: new Date().toLocaleTimeString(),
                estado: "Pendiente",
                total: total,
                cliente: { // Guardamos los datos aquí para que el WhatsApp los lea directo
                    nombre: cliente.nombre,
                    telefono: cliente.telefono,
                    direccion: cliente.direccion
                },
                items: carrito // Guardamos qué pidió
            };

            // 2. Guardar en JSON Server
            await api.post('/pedidos', nuevoPedido);

            alert(`¡Pedido Enviado! Gracias ${cliente.nombre}. Atento a tu WhatsApp.`);
            setCarrito([]);
            setCliente({ nombre: '', telefono: '', direccion: '' });
            navigate('/'); // Volver al inicio
        } catch (error) {
            alert("Error al enviar pedido");
        }
    };

    return (
        <div className="container-fluid bg-light min-vh-100 py-4">
            <div className="container">
                <h2 className="text-center mb-4 fw-bold">🍔 DarkKitchen Menú Digital</h2>

                <div className="row">
                    {/* COLUMNA IZQUIERDA: PRODUCTOS */}
                    <div className="col-md-8">
                        <div className="row">
                            {productos.map(p => (
                                <div key={p.id} className="col-md-6 mb-4">
                                    <div className="card shadow-sm border-0 h-100">
                                        <div className="card-body text-center">
                                            <div className="display-1 mb-2">🍔</div> {/* Puedes poner p.imagen si tienes url */}
                                            <h5 className="card-title">{p.nombre}</h5>
                                            <h4 className="text-primary fw-bold">S/ {p.precio}</h4>
                                            <p className="text-muted small">Stock disponible: {p.stock}</p>
                                            <button onClick={() => agregar(p)} className="btn btn-outline-primary w-100 rounded-pill">
                                                Agregar al Pedido
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* COLUMNA DERECHA: CARRITO Y CHECKOUT */}
                    <div className="col-md-4">
                        <div className="card shadow border-0 sticky-top" style={{ top: '20px' }}>
                            <div className="card-header bg-dark text-white">
                                <h5 className="mb-0">🛒 Tu Pedido</h5>
                            </div>
                            <div className="card-body">
                                {carrito.length === 0 ? (
                                    <p className="text-muted text-center">Tu carrito está vacío</p>
                                ) : (
                                    <ul className="list-group list-group-flush mb-3">
                                        {carrito.map((item, idx) => (
                                            <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                                                <div>
                                                    <small className="fw-bold">{item.nombre}</small>
                                                    <div className="text-muted small">x{item.cantidad}</div>
                                                </div>
                                                <span>S/ {item.precio * item.cantidad}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
                                    <span>Total:</span>
                                    <span>S/ {total}</span>
                                </div>

                                <hr />
                                <h6>📄 Tus Datos (Para el Delivery)</h6>
                                <form onSubmit={confirmarPedido}>
                                    <div className="mb-2">
                                        <input type="text" className="form-control form-control-sm" placeholder="Tu Nombre" required
                                            value={cliente.nombre} onChange={e => setCliente({ ...cliente, nombre: e.target.value })} />
                                    </div>
                                    <div className="mb-2">
                                        <input type="tel" className="form-control form-control-sm" placeholder="WhatsApp (Ej: 51999...)" required
                                            value={cliente.telefono} onChange={e => setCliente({ ...cliente, telefono: e.target.value })} />
                                    </div>
                                    <div className="mb-3">
                                        <input type="text" className="form-control form-control-sm" placeholder="Dirección de entrega" required
                                            value={cliente.direccion} onChange={e => setCliente({ ...cliente, direccion: e.target.value })} />
                                    </div>
                                    <button type="submit" className="btn btn-success w-100 fw-bold">CONFIRMAR PEDIDO 🛵</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tienda;