export default function VendorCard({ vendor }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-5 border hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">{vendor.name}</h2>
        <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-600 font-medium">
          {vendor.category}
        </span>
      </div>

      <p className="mt-2 text-sm text-green-600 font-medium">{vendor.discount}</p>

      <div className="mt-4">
        <h3 className="font-medium text-gray-700 mb-2">Items Available:</h3>
        <div className="space-y-1">
          {vendor.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-gray-700">{item.name}</span>
              <span className="font-medium">₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-500">📍 {vendor.location}</p>
    </div>
  );
}
