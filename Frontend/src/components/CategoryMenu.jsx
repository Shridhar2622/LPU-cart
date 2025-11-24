export default function CategoryMenu({ selected, onChange }) {
  const categories = [
    { name: "All", icon: "📦" },
    { name: "Food", icon: "🍔" },
    { name: "Stationary", icon: "📚" },
    { name: "Electronics", icon: "🔌" },
    { name: "Clothing", icon: "👕" },
  ];

  return (
    <div className="flex gap-4 overflow-x-auto py-3 px-2">
      {categories.map((c) => (
        <button
          key={c.name}
          onClick={() => onChange(c.name)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-sm border transition 
          ${selected === c.name ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
        >
          <span className="text-lg">{c.icon}</span>
          <span className="font-medium">{c.name}</span>
        </button>
      ))}
    </div>
  );
}
