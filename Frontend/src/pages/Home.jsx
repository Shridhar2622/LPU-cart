import { useEffect, useState } from "react";
import axios from "axios";
import VendorCard from "../components/VendorCard";
import CategoryMenu from "../components/CategoryMenu";

export default function Home() {
  const [vendors, setVendors] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/vendors")
      .then((res) => setVendors(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredVendors =
    selectedCategory === "All"
      ? vendors
      : vendors.filter((v) => v.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">Find What You Need 👇</h1>

      <CategoryMenu selected={selectedCategory} onChange={setSelectedCategory} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {filteredVendors.map((v) => (
          <VendorCard key={v.id} vendor={v} />
        ))}
      </div>
    </div>
  );
}
