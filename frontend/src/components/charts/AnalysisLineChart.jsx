import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AnalysisLineChart = ({ data, yKey, yLabel, color }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 20 }} // Added more bottom margin for label
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="scrap_pct" label={{ value: 'Scrap Content (%)', position: 'insideBottom', offset: -15 }} />
        <YAxis label={{ value: yLabel, angle: -90, position: 'insideLeft' }} />
        <Tooltip formatter={(value) => value.toFixed(2)} />
        <Legend verticalAlign="top" />
        <Line type="monotone" dataKey={yKey} stroke={color} activeDot={{ r: 8 }} name={yLabel} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default AnalysisLineChart;