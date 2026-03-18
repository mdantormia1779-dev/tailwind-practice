import React from 'react';
import { Line, LineChart } from 'recharts';
const data = [
  { id: 1, name: "Basic", price: 20 },
  { id: 2, name: "Standard", price: 50 },
  { id: 3, name: "Premium", price: 90 }
];

const Chart = () => {
    return (
        <div>
            <LineChart style={{ width: '100%', aspectRatio: 1.618, maxWidth: 600 }} responsive data={data}>
                <Line dataKey="price" />
            </LineChart>
        </div>
    );
};

export default Chart;