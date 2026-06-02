import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
  } from "recharts";
  
  export default function AccuracyTrendChart() {
  
    const data = [
      { month: "Jan", accuracy: 81 },
      { month: "Feb", accuracy: 84 },
      { month: "Mar", accuracy: 86 },
      { month: "Apr", accuracy: 89 },
      { month: "May", accuracy: 91 }
    ];
  
    return (
      <div className="bg-white p-4 rounded shadow">
  
        <h2 className="font-bold mb-4">
          Model Accuracy Trend
        </h2>
  
        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <LineChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
  
            <Line
              type="monotone"
              dataKey="accuracy"
            />
          </LineChart>
        </ResponsiveContainer>
  
      </div>
    );
  }