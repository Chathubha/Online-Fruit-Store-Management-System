function FruitCard({ fruit }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", width: "150px" }}>
      <h4>{fruit.name}</h4>
      <p>Price: ${fruit.price}</p>
      <button>Edit</button>
      <button style={{ marginLeft: "5px" }}>Delete</button>
    </div>
  );
}

export default FruitCard;
