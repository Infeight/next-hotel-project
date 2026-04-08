const history = [
  {
    title: "1 Hotel Mayfair",
    date: "Aug 12 - Aug 15, 2024",
    price: "€1,200",
  },
  {
    title: "Hôtel de Crillon",
    date: "Jun 20 - Jun 25, 2024",
    price: "€4,800",
  },
  {
    title: "Post Ranch Inn",
    date: "Mar 05 - Mar 08, 2024",
    price: "$3,150",
  },
];

export default function BookingHistory() {
  return (
    <div>
      <h3 className="font-semibold mb-4 text-black">Booking History</h3>

      <div className="flex flex-col gap-3 text-black">
        {history.map((h, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-2xl flex gap-6 justify-between items-center"
          >
            <div>
              <h4 className="text-sm font-medium">{h.title}</h4>
              <p className="text-xs text-gray-500">{h.date}</p>
            </div>

            <span className="text-xs font-bold text-gray-500">
              {h.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}