import React from 'react';

interface DashboardProps {
  totalItemTypes: number;
  totalValue: number;
  outOfStockCount: number;
}

const Dashboard: React.FC<DashboardProps> = ({ totalItemTypes, totalValue, outOfStockCount }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* รายการสินค้าทั้งหมด */}
        <div className="bg-white p-8 rounded-xl border border-blue-100 shadow-sm transition hover:shadow-md">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-sm font-medium text-gray-500">จำนวนของสินค้าแต่ละชนิดทั้งหมด</h2>
              <p className="text-5xl font-extrabold text-gray-900 mt-2">{totalItemTypes}</p>
            </div>
          </div>
        </div>

        {/* มูลค่ารวม */}
        <div className="bg-white p-8 rounded-xl border border-green-100 shadow-sm transition hover:shadow-md">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 text-green-700 p-4 rounded-full text-3xl"></div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">มูลค่ารวมของสต๊อก</h2>
              <p className="text-5xl font-extrabold text-gray-900 mt-2">
                <span className="text-2xl font-semibold text-gray-500 mr-1">฿</span>
                {totalValue.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* สินค้าที่หมด */}
        <div className="bg-white p-8 rounded-xl border border-red-100 shadow-sm transition hover:shadow-md">
          <div className="flex items-center gap-4">
            <div className="bg-red-100 text-red-700 p-4 rounded-full text-3xl"></div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">สินค้าที่หมด (Out)</h2>
              <p className="text-5xl font-extrabold text-red-600 mt-2">{outOfStockCount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;