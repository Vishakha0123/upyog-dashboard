import {
  Building2,
  CheckCircle,
  XCircle,
  IndianRupee,
} from "lucide-react";

export default function KPIcards({ data }) {

  const totalProperties = data.length;

  const approved = data.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejected = data.filter(
    (item) => item.status === "Rejected"
  ).length;

  const totalCollection = data.reduce(
    (sum, item) => sum + item.collection_inr,
    0
  );

  const cards = [
    {
      title: "Total Properties",
      value: totalProperties,
      icon: <Building2 />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Approved",
      value: approved,
      icon: <CheckCircle />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: <XCircle />,
      color: "from-red-500 to-pink-500",
    },
    {
      title: "Collection",
     value: `₹${Number(totalCollection).toLocaleString("en-IN")}`,
      icon: <IndianRupee />,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {cards.map((card) => (

        <div
          key={card.title}
          className={`bg-gradient-to-r ${card.color}
          rounded-3xl p-6 shadow-2xl`}
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-white/80">
                {card.title}
              </p>

              <h2 className="text-2xl xl:text-3xl font-bold mt-3 break-words">
                {card.value}
              </h2>

            </div>

            <div className="bg-white/20 p-3 rounded-2xl">
              {card.icon}
            </div>

          </div>

        </div>
      ))}

    </div>
  );
}