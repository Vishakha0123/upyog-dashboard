import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StatusChart({ data }) {

  const approved = data.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejected = data.filter(
    (item) => item.status === "Rejected"
  ).length;

  const pending = data.filter(
    (item) => item.status === "Pending"
  ).length;

  const chartData = [
    { name: "Approved", value: approved },
    { name: "Rejected", value: rejected },
    { name: "Pending", value: pending },
  ];

  const COLORS = [
    "#22c55e",
    "#ef4444",
    "#f59e0b",
  ];

  return (
    <div className="bg-[#1e293b] p-6 rounded-3xl shadow-xl">

      <h2 className="text-2xl font-bold mb-6 text-white">
        Property Status
      </h2>

      <ResponsiveContainer width="100%" height={350}>

        <PieChart>

          <Pie
            data={chartData}
            dataKey="value"
            outerRadius={120}
            label
          >
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}