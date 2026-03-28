import React, { useState } from 'react';
import type { Product } from '../types';

// คอมโพเนนต์การ์ดสินค้าแยกต่างหากเพื่อโค้ดที่สะอาด
interface ProductCardProps {
  product: Product;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, updateQuantity, deleteProduct }) => (
  <div 
    key={product.id} 
    className={`bg-white rounded-2xl shadow-md p-6 border border-gray-100 space-y-4 transition hover:shadow-lg ${
      product.quantity === 0 ? 'bg-red-50 border-red-200' : ''
    }`}
  >
    <div className="flex items-start gap-4">
      <div className={`p-4 rounded-xl text-2xl text-white ${product.quantity === 0 ? 'bg-red-400' : 'bg-blue-500'}`}>
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 leading-tight flex items-center gap-2">
          {product.name}
          {product.quantity === 0 && (
            <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">สินค้าหมด</span>
          )}
        </h3>
        <p className="text-gray-500 mt-1">รหัส: {product.id}</p>
      </div>
    </div>

    <div className="flex justify-between items-end bg-gray-50 rounded-lg p-3">
      <div>
        <p className="text-sm text-gray-400">ราคา</p>
        <p className="text-xl font-bold text-gray-900">
          <span className="text-sm font-medium text-gray-400">฿</span>{product.price.toLocaleString()}
        </p>
      </div>
      <div>
        <p className="text-sm text-gray-400 text-right">จำนวน</p>
        <p className={`text-4xl font-extrabold text-right ${product.quantity === 0 ? 'text-red-600' : 'text-gray-900'}`}>
          {product.quantity}
        </p>
      </div>
    </div>

    <div className="flex justify-between items-center gap-2 pt-2">
      <div className="flex gap-1.5">
        <button 
          onClick={() => updateQuantity(product.id, -1)}
          className="bg-gray-100 text-gray-800 w-10 h-10 rounded-full hover:bg-gray-200 transition font-black text-lg shadow-sm"
          title="ลดทีละ 1"
        >
          -
        </button>
        <button 
          onClick={() => updateQuantity(product.id, 1)}
          className="bg-green-100 text-green-800 w-10 h-10 rounded-full hover:bg-green-200 transition font-black text-lg shadow-sm"
          title="เพิ่มทีละ 1"
        >
          +
        </button>
      </div>
      <button 
        onClick={() => deleteProduct(product.id)}
        className="bg-red-100 text-red-800 px-5 py-2 rounded-full hover:bg-red-200 text-sm font-semibold transition"
        title="ลบออกจากระบบ"
      >
        ลบ
      </button>
    </div>
  </div>
);

interface ProductsProps {
  products: Product[];
  addProduct: (name: string, price: number, quantity: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

const Products: React.FC<ProductsProps> = ({ products, addProduct, updateQuantity, deleteProduct }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [quantity, setQuantity] = useState<number | ''>('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || price === '' || quantity === '') return;
    addProduct(name, Number(price), Number(quantity));
    setName('');
    setPrice('');
    setQuantity('');
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* ส่วนค้นหา */}
      <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100">
        <input
          type="text"
          placeholder="🔍ค้นหาชื่อสินค้า..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* ฟอร์มเพิ่มสินค้า */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <span></span>เพิ่มสินค้าใหม่
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-5 items-end">
          <div className="flex-1 w-full space-y-1">
            <label className="text-sm font-medium text-gray-600">ชื่อสินค้า </label>
            <input
              type="text"
              placeholder="เช่น กระดาษ A4"
              required
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="w-full md:w-40 space-y-1">
            <label className="text-sm font-medium text-gray-600">ราคา(บาท) </label>
            <input
              type="number"
              placeholder="เช่น 120"
              min="0"
              required
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
              value={price}
              onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : '')}
            />
          </div>
          <div className="w-full md:w-48 space-y-1">
            <label className="text-sm font-medium text-gray-600">จำนวน </label>
            <input
              type="number"
              placeholder="เช่น 150"
              min="0"
              required
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value ? Number(e.target.value) : '')}
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-8 py-3.5 rounded-lg hover:bg-blue-700 transition font-semibold text-lg shadow-md hover:shadow-lg w-full md:w-auto">
            เพิ่มสินค้า
          </button>
        </form>
      </div>

      {/* รายการสินค้าแบบ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length === 0 ? (
          <div className="md:col-span-2 lg:col-span-3 text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <div className="text-6xl mb-4"></div>
            {/* <p className="text-xl text-gray-200 font-medium">ไม่พบรายการสินค้า</p> */}
            {/* <p className="text-xl text-gray-200 mt-1">ลองค้นหาใหม่ หรือเพิ่มสินค้า</p> */}
          </div>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              updateQuantity={updateQuantity} 
              deleteProduct={deleteProduct} 
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Products;