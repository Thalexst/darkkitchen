import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../services/api';

const Productos = () => {
    const [productos, setProductos] = useState([]);
    const [form, setForm] = useState({ nombre: '', precio: 0, stock: 0 });
    const [editando, setEditando] = useState(null);

    useEffect(() => { cargarProductos() }, []);

    const cargarProductos = async () => {
        const res = await api.get('/productos');
        setProductos(res.data);
    };

    const guardar = async (e) => {
        e.preventDefault();
        if (editando) {
            await api.put(`/productos/${editando}`, form);
        } else {
            await api.post('/productos', form);
        }
        setForm({ nombre: '', precio: 0, stock: 0 });
        setEditando(null);
        cargarProductos();
    };

    const eliminar = async (id) => {
        if (window.confirm('¿Eliminar?')) {
            await api.delete(`/productos/${id}`);
            cargarProductos();
        }
    };

    const cargarParaEditar = (prod) => {
        setForm(prod);
        setEditando(prod.id);
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h2 className="mb-4">🍔 Gestión de Productos</h2>
                <div className="row">
                    {/* FORMULARIO */}
                    <div className="col-md-4">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title mb-3">{editando ? 'Editar' : 'Nuevo'} Producto</h5>
                                <form onSubmit={guardar}>
                                    <div className="mb-2">
                                        <label>Nombre</label>
                                        <input type="text" className="form-control" value={form.nombre}
                                            onChange={e => setForm({ ...form, nombre: e.target.value })} required />
                                    </div>
                                    <div className="mb-2">
                                        <label>Precio</label>
                                        <input type="number" className="form-control" value={form.precio}
                                            onChange={e => setForm({ ...form, precio: Number(e.target.value) })} required />
                                    </div>
                                    <div className="mb-3">
                                        <label>Stock</label>
                                        <input type="number" className="form-control" value={form.stock}
                                            onChange={e => setForm({ ...form, stock: Number(e.target.value) })} required />
                                    </div>
                                    <button className="btn btn-primary w-100">Guardar</button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* TABLA */}
                    <div className="col-md-8">
                        <table className="table table-hover shadow-sm bg-white rounded">
                            <thead className="table-light">
                                <tr>
                                    <th>Nombre</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productos.map(p => (
                                    <tr key={p.id}>
                                        <td>{p.nombre}</td>
                                        <td>S/ {p.precio}</td>
                                        <td>
                                            <span className={`badge ${p.stock < 10 ? 'bg-danger' : 'bg-success'}`}>
                                                {p.stock} un.
                                            </span>
                                        </td>
                                        <td>
                                            <button onClick={() => cargarParaEditar(p)} className="btn btn-sm btn-warning me-2"><i className="bi bi-pencil"></i></button>
                                            <button onClick={() => eliminar(p.id)} className="btn btn-sm btn-danger"><i className="bi bi-trash"></i></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};
export default Productos;