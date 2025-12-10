import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar'; // Ajusta la ruta ../../ según corresponda
import api from '../../services/api';         // Ajusta la ruta ../../ según corresponda

// --- CONFIGURACIÓN (SOLO CAMBIA ESTO) ---
const ENDPOINT = '/repartidores';            // 1. ¿A qué ruta de la API llama?
const TITULO = 'Gestión de Repartidores';    // 2. Título de la página
const CAMPOS = [                            // 3. ¿Qué campos tiene el formulario?
    { name: 'nombre', label: 'Nombre Motorizado', type: 'text' },
    { name: 'placa', label: 'Placa Moto', type: 'text' },
    { name: 'estado', label: 'Estado (Disponible/Ocupado)', type: 'text' }
];
// ----------------------------------------

const CrudGenerico = () => {
    const [data, setData] = useState([]);
    const [form, setForm] = useState({});

    useEffect(() => { cargar() }, []);

    const cargar = async () => {
        const res = await api.get(ENDPOINT);
        setData(res.data);
    };

    const guardar = async (e) => {
        e.preventDefault();
        if (form.id) {
            await api.put(`${ENDPOINT}/${form.id}`, form);
        } else {
            await api.post(ENDPOINT, form);
        }
        setForm({}); // Limpiar form
        cargar();
    };

    const eliminar = async (id) => {
        if (window.confirm('¿Seguro de eliminar?')) {
            await api.delete(`${ENDPOINT}/${id}`);
            cargar();
        }
    };

    const editar = (item) => setForm(item);

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <h2 className="mb-4">{TITULO}</h2>
                <div className="row">
                    {/* Formulario */}
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-sm">
                            <div className="card-header bg-primary text-white">Formulario</div>
                            <div className="card-body">
                                <form onSubmit={guardar}>
                                    {CAMPOS.map((campo) => (
                                        <div className="mb-3" key={campo.name}>
                                            <label className="form-label">{campo.label}</label>
                                            <input
                                                type={campo.type}
                                                className="form-control"
                                                value={form[campo.name] || ''}
                                                onChange={e => setForm({ ...form, [campo.name]: e.target.value })}
                                                required
                                            />
                                        </div>
                                    ))}
                                    <div className="d-grid gap-2">
                                        <button type="submit" className="btn btn-success">
                                            {form.id ? 'Actualizar' : 'Guardar Nuevo'}
                                        </button>
                                        {form.id && <button type="button" onClick={() => setForm({})} className="btn btn-secondary">Cancelar</button>}
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Tabla */}
                    <div className="col-md-8">
                        <div className="table-responsive shadow-sm">
                            <table className="table table-striped table-hover border">
                                <thead className="table-dark">
                                    <tr>
                                        <th>ID</th>
                                        {CAMPOS.map(c => <th key={c.name}>{c.label}</th>)}
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((item) => (
                                        <tr key={item.id}>
                                            <td>{item.id}</td>
                                            {CAMPOS.map(c => <td key={c.name}>{item[c.name]}</td>)}
                                            <td>
                                                <button onClick={() => editar(item)} className="btn btn-sm btn-warning me-2">✏️</button>
                                                <button onClick={() => eliminar(item.id)} className="btn btn-sm btn-danger">🗑️</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CrudGenerico;