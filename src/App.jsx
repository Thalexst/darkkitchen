import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// --- IMPORTAR LA TIENDA (ESTO FALTABA) ---
import Tienda from './pages/cliente/Tienda';

// --- MÓDULO ADMIN ---
import Productos from './pages/admin/Productos';
import Categorias from './pages/admin/Categorias';
import Proveedores from './pages/admin/Proveedores';
import Insumos from './pages/admin/Insumos';

// --- MÓDULO OPERACIONES ---
import Pedidos from './pages/operaciones/Pedidos';
import Clientes from './pages/operaciones/Clientes';
import Repartidores from './pages/operaciones/Repartidores';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<Login />} />

        {/* --- AQUÍ ESTÁ LA RUTA QUE FALTABA --- */}
        <Route path="/tienda" element={<Tienda />} />

        {/* Ruta Privada */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Rutas ADMIN */}
        <Route path="/admin/productos" element={<Productos />} />
        <Route path="/admin/categorias" element={<Categorias />} />
        <Route path="/admin/proveedores" element={<Proveedores />} />
        <Route path="/admin/insumos" element={<Insumos />} />

        {/* Rutas OPERACIONES */}
        <Route path="/operaciones/pedidos" element={<Pedidos />} />
        <Route path="/operaciones/clientes" element={<Clientes />} />
        <Route path="/operaciones/repartidores" element={<Repartidores />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;