
function FilterButtons({ filter, setFilter }) {
  const options = ["All", "Completed", "Pending"];

  return (
    <div style={{ margin: "10px 0" }}>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => setFilter(option)}
          style={{
            marginRight: "8px",
            fontWeight: filter === option ? "bold" : "normal",
            backgroundColor: filter === option ? "#ddd" : "white",
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;