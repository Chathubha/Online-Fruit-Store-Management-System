import FruitCard from "../components/FruitCard";

function FruitList() {
  const fruits = [
    { id: 1, name: "Apple", price: 2 },
    { id: 2, name: "Banana", price: 1 },
    { id: 3, name: "Mango", price: 3 },
  ];

  return (
    <div>
      <h2>All Fruits</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {fruits.map(fruit => (
          <FruitCard key={fruit.id} fruit={fruit} />
        ))}
      </div>
    </div>
  );
}

export default FruitList;
