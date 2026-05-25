import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function CollectionChart({ data }) {

  const tenants = [...new Set(data.map((d) => d.tenant))];

  const chartData = tenants.map((tenant) => {

    const cityData = data.filter(
      (item) => item.tenant === tenant
    );

    const totalCollection = cityData.reduce(
      (sum, item) => sum + item.collection_inr,
      0
    );

    return {
      city: tenant,
      collection: totalCollection,
    };
  });

  return (
    <div className="bg-[#1e293b] p-6 rounded-3xl shadow-xl">

      <h2 className="text-2xl font-bold mb-6 text-white">
        Collection by City
      </h2>

      <ResponsiveContainer width="100%" height={350}>

        <BarChart data={chartData}>

          <XAxis dataKey="city" stroke="#94a3b8" />

          <YAxis stroke="#94a3b8" />

          <Tooltip />

          <Bar
            dataKey="collection"
            radius={[10, 10, 0, 0]}
            fill="#3b82f6"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}