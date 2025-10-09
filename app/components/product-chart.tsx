"use client"
import { AreaChart, CartesianGrid, ResponsiveContainer } from "recharts";

interface ChartData {
  week: string;
  products: number;
}
export default function ProductChart({ data }: { data: ChartData[] }) {
  return <div className="h-48 w-full">
    <ResponsiveContainer width="100%" height="100%">
        <AreaChart={data}
        margin:{{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
        <CartesianGrid strokeDasharray="3 3" stroke=" #f0f0f0" />
        <XAxis 
        dataKey="week"
        stroke= "666"
        fontSize={12}
        axisLine={false}
        tickLine={false}
        />

        <YAxis 
        stroke= "666"
        fontSize={12}
        axisLine={false}
        tickLine={false}
        allowDecimals={false}
        />
        </AreaChart>
    </ResponsiveContainer>
  </div>
);
  
}
