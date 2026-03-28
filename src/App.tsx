import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

function App() {
  // เรียกใช้ Custom Hook ที่ App level เพื่อให้ State ไม่หายเมื่อสลับหน้า
  const inventoryData = useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 font-sans">
        {/* Navbar */}
        <nav className="bg-white shadow-sm mb-8">
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex space-x-8 h-16 items-center">
              <span className="font-bold text-xl text-gray-800 mr-4">StockManager</span>
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  `font-medium transition ${isActive ? 'text-blue-600 border-b-2 border-blue-600 py-5' : 'text-gray-500 hover:text-gray-900'}`
                }
              >
                Dashboard
              </NavLink>
              <NavLink 
                to="/products" 
                className={({ isActive }) => 
                  `font-medium transition ${isActive ? 'text-blue-600 border-b-2 border-blue-600 py-5' : 'text-gray-500 hover:text-gray-900'}`
                }
              >
                จัดการสินค้า
              </NavLink>
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <main className="max-w-5xl mx-auto px-4 pb-12">
          <Routes>
            <Route path="/" element={<Dashboard {...inventoryData} />} />
            <Route path="/products" element={<Products {...inventoryData} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;