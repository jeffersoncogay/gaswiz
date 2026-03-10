import { Station } from "../data/stations";

interface Props {
  station: Station;
}

export default function StationCard({ station }: Props) {
  const promoColor = {
    free: "bg-yellow-100 text-yellow-800",
    cashback: "bg-green-100 text-green-800",
    discount: "bg-red-100 text-red-800",
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-3">
      <div className="flex items-center gap-4">
        <img src={station.logo} alt={station.brand} className="w-10 h-10" />
        <div className="flex-1">
          <h3 className="font-semibold">{station.name}</h3>
          <p className="text-gray-600">
            Gasoline: ₱{station.gasoline.toFixed(2)} · Diesel: ₱{station.diesel.toFixed(2)}
          </p>
          <p className="text-gray-400 text-sm">{station.distance} km away · Updated {station.updated}</p>
          {station.promo && (
            <span className={`inline-block mt-1 px-2 py-1 rounded text-sm font-medium ${promoColor[station.promoType || 'discount']}`}>
              {station.promo}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}