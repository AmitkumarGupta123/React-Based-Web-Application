
const Pagination = ({ totalPages, page, setPage }) => {
  const handlePrev = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  return (
    <div className="pagination">
      
      <button onClick={handlePrev} disabled={page === 1}>
         Previous
      </button>

      {/* Page Numbers */}
      {Array(totalPages)
        .fill()
        .map((_, index) => (
          <button
            key={index}
            className={page === index + 1 ? "active" : ""}
            onClick={() => setPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

     
      <button onClick={handleNext} disabled={page === totalPages}>
        Next ➡
      </button>
    </div>
  );
};

export default Pagination;

