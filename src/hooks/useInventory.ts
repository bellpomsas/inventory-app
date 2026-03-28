import { useState } from 'react';
import type { Product } from '../types';
export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([]);

  // เพิ่มสินค้า
  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(), // ใช้ Timestamp เป็น ID ชั่วคราว
      name,
      price,
      quantity
    };
    setProducts([...products, newProduct]);
  };

  // อัปเดตจำนวนสินค้า (ใช้ map)
  const updateQuantity = (id: number, delta: number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        // ป้องกันไม่ให้จำนวนติดลบ
        const newQuantity = Math.max(0, p.quantity + delta);
        return { ...p, quantity: newQuantity };
      }
      return p;
    }));
  };

  // ลบสินค้า (ใช้ filter)
  const deleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // --- ข้อมูลสรุปสำหรับ Dashboard ---
  const totalItemTypes = products.length;
  
  // คำนวณมูลค่ารวม (ใช้ reduce)
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  
  // จำนวนสินค้าที่ของหมด (ใช้ filter)
  const outOfStockCount = products.filter(p => p.quantity === 0).length;

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
    totalItemTypes,
    totalValue,
    outOfStockCount
  };
};