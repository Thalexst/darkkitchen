import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        // Verificamos credenciales contra el json-server
        const res = await api.get(`/usuarios?email=${email}&pass=${pass}`);
        if (res.data.length > 0) {
            localStorage.setItem('user', JSON.stringify(res.data[0]));
            navigate('/dashboard');
        } else {
            alert('Error de acceso: Email o contraseña incorrectos');
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow p-4" style={{ width: '350px' }}>
                <h2 className="text-center text-primary mb-4">DarkKitchen Hub</h2>

                {/* Formulario de Login */}
                <form onSubmit={handleLogin}>
                    <input
                        className="form-control mb-3"
                        placeholder="Email (admin@dark.com)"
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input
                        className="form-control mb-3"
                        type="password"
                        placeholder="Pass (123)"
                        onChange={e => setPass(e.target.value)}
                    />
                    <button className="btn btn-primary w-100">Ingresar</button>
                </form>

                {/* --- SECCIÓN NUEVA: ACCESO A TIENDA --- */}
                <div className="mt-4 text-center border-top pt-3">
                    <p className="text-muted small mb-2">¿Tienes hambre?</p>
                    <a href="/tienda" className="btn btn-outline-warning w-100 fw-bold">
                        🍽️ Ir al Menú Digital
                    </a>
                </div>

            </div>
        </div>
    );
};

export default Login;