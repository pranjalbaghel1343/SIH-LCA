import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const ImpactBarChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="co2" fill="#82ca9d" name="CO₂ (kg/t)" />
        <Bar dataKey="energy" fill="#8884d8" name="Energy (MJ/t)" />
        <Bar dataKey="water" fill="#00c49f" name="Water (m³/t)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ImpactBarChart;
