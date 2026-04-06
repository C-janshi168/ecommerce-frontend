const Filters = ({ setCategory }) => {
  return (
    <div>
      <h4>Filter by Category</h4>

      {/* Filter Buttons */}
      <button onClick={() => setCategory("all")}>All</button>
      <button onClick={() => setCategory("men's clothing")}>Men</button>
      <button onClick={() => setCategory("women's clothing")}>Women</button>
      <button onClick={() => setCategory("electronics")}>Electronics</button>
      <button onClick={() => setCategory("jewelery")}>Jewelry</button>

    </div>
  );
};

export default Filters;