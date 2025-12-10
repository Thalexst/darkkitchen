import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../services/api';

const Pedidos = () => {
    const [pedidos, setPedidos] = useState([]);

    useEffect(() => { cargarPedidos() }, []);

    const cargarPedidos = async () => {
        // Truco: _expand=cliente trae los datos del cliente junto al pedido
        const res = await api.get('/pedidos?_expand=cliente');
        setPedidos(res.data);
    };

    const moverPedido = async (id, nuevoEstado) => {
        await api.patch(`/pedidos/${id}`, { estado: nuevoEstado });
        cargarPedidos();
    };

    // --- NUEVA FUNCIÓN PARA WHATSAPP ---
    const enviarWhatsApp = (pedido) => {
        // Si no hay teléfono, usa uno por defecto para probar
        const telefono = pedido.cliente?.telefono || '51999999999';
        const nombre = pedido.cliente?.nombre || 'Cliente';

        // Mensaje personalizado
        const mensaje = `Hola ${nombre}, tu pedido #${pedido.id} por un total de S/ ${pedido.total} ya salió de la cocina y está en camino 🛵. ¡Atento!`;

        // Crear enlace y abrir en nueva pestaña
        const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank');
    };

    // Función para filtrar por columna
    const renderColumna = (titulo, estado, color) => (
        <div className="col-md-4">
            <div className={`card bg-light border-${color} mb-3`}>
                <div className={`card-header bg-${color} text-white fw-bold`}>
                    {titulo} ({pedidos.filter(p => p.estado === estado).length})
                </div>
                <div className="card-body" style={{ minHeight: '400px', overflowY: 'auto' }}>
                    {pedidos.filter(p => p.estado === estado).map(p => (
                        <div key={p.id} className="card mb-2 shadow-sm">
                            <div className="card-body p-2">
                                <h6 className="card-title">#{p.id} - {p.cliente?.nombre || 'Cliente'}</h6>
                                <p className="card-text small mb-1">Total: S/ {p.total}</p>

                                <div className="mt-2">
                                    {/* BOTONES PARA PENDIENTES */}
                                    {estado === 'Pendiente' && (
                                        <button onClick={() => moverPedido(p.id, 'En Ruta')} className="btn btn-warning btn-sm w-100">
                                            Cocinar 🔥
                                        </button>
                                    )}

                                    {/* BOTONES PARA EN RUTA (AQUÍ ESTÁ EL WHATSAPP) */}
                                    {estado === 'En Ruta' && (
                                        <div className="d-grid gap-2">
                                            <button onClick={() => moverPedido(p.id, 'Entregado')} className="btn btn-success btn-sm">
                                                Confirmar Entrega 🛵
                                            </button>

                                            {/* --- BOTÓN DE WHATSAPP INTEGRADO --- */}
                                            <button onClick={() => enviarWhatsApp(p)} className="btn btn-outline-success btn-sm">
                                                <i className="bi bi-whatsapp me-2"></i> Avisar al Cliente
                                            </button>

                                            <button onClick={() => moverPedido(p.id, 'Pendiente')} className="btn btn-outline-secondary btn-sm">
                                                ⬅ Volver
                                            </button>
                                        </div>
                                    )}

                                    {/* BOTONES PARA ENTREGADOS */}
                                    {estado === 'Entregado' && (
                                        <span className="badge bg-success w-100 py-2">✅ Completado</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <>
            <Navbar />
            <div className="container-fluid px-4">
                <h2 className="mb-4 text-center">📟 Control de Pedidos en Vivo</h2>
                <div className="row">
                    {renderColumna('🕒 Pendientes', 'Pendiente', 'danger')}
                    {renderColumna('🔥 En Cocina / Ruta', 'En Ruta', 'warning')}
                    {renderColumna('✅ Entregados', 'Entregado', 'success')}
                </div>
            </div>
        </>
    );
};

export default Pedidos;