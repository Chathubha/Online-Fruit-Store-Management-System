function AddFruit() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Fruit added (This will connect to backend later)");
  };

  return (
    <div>
      <h2>Add New Fruit</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Fruit Name" required />
        <input type="number" placeholder="Price" required />
        <button type="submit">Add Fruit</button>
      </form>
    </div>
  );
}

export default AddFruit;
