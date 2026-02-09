const categories = [
  "All",
  "Cruiser Bikes",
  "Sport Bikes",
  "Naked Bikes",
  "Touring Bikes",
  "Cafe Racer",
  "Classic Bikes",
  
];

export default function BikeNavbar({ setCategory }) {
  return (
    <div className="bike-navbar">
      {categories.map(cat => (
        <button key={cat} className="category-btn" onClick={() => setCategory(cat)}>
          {cat}
        </button>
      ))}
    </div>
  );
}

