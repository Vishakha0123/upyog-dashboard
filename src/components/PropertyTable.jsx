export default function PropertyTable({ data }) {
  return (
    <div className="bg-[#1e293b] rounded-3xl p-6 shadow-xl overflow-auto">

      <h2 className="text-2xl font-bold mb-6 text-white">
        Properties
      </h2>

      <table className="w-full text-left">

        <thead>

          <tr className="text-gray-400 border-b border-gray-700">

            <th className="pb-4">ID</th>
            <th className="pb-4">City</th>
            <th className="pb-4">Owner</th>
            <th className="pb-4">Status</th>
            <th className="pb-4">Tax</th>

          </tr>

        </thead>

        <tbody>

          {data.slice(0, 10).map((property) => (

            <tr
              key={property.property_id}
              className="border-b border-gray-800"
            >

              <td className="py-4">
                {property.property_id}
              </td>

              <td>{property.tenant}</td>

              <td>{property.owner_name}</td>

              <td>

                <span
                  className={`
                  px-3 py-1 rounded-full text-sm

                  ${
                    property.status === "Approved"
                      ? "bg-green-500/20 text-green-400"
                      : property.status === "Rejected"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }
                  `}
                >
                  {property.status}
                </span>

              </td>

              <td>
                ₹{property.annual_tax_inr}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}