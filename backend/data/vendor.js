module.exports = [
  {
    id: 1,
    name: "Raj Electronics",
    category: "Electronics",
    items: [
      { name: "Laptop Charger", price: 450, available: true },
      { name: "Pendrive 32GB", price: 350, available: false },
      { name: "HDMI Cable", price: 150, available: true }
    ],
    discount: "10% off on accessories",
    location: "Block 14 Market"
  },

  {
    id: 2,
    name: "Food Corner",
    category: "Food",
    items: [
      { name: "Veg Sandwich", price: 60, available: true },
      { name: "Cold Coffee", price: 40, available: true },
      { name: "French Fries", price: 50, available: true }
    ],
    discount: "Buy 1 Get 1 Cold Coffee",
    location: "Block 1 Food Court"
  },

  {
    id: 3,
    name: "Campus Stationary",
    category: "Stationary",
    items: [
      { name: "A4 Sheets (Pack)", price: 40, available: true },
      { name: "Black Pen", price: 10, available: true },
      { name: "Register Notebook", price: 60, available: false }
    ],
    discount: "5% off above ₹100",
    location: "Block 6 Market"
  },

  {
    id: 4,
    name: "Quick Bites",
    category: "Food",
    items: [
      { name: "Burger", price: 80, available: true },
      { name: "Pasta", price: 90, available: true },
      { name: "Sprite", price: 20, available: true }
    ],
    discount: "Combo: Burger + Sprite @ ₹90",
    location: "Block 2 Cafeteria"
  }
];
