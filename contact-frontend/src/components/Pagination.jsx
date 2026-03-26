function Pagination({ totalContacts, contactsPerPage, currentPage, setCurrentPage }) {

  const totalPages = Math.ceil(totalContacts / contactsPerPage);

  // If no data, don't show pagination
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">

      {/* ⬅️ Prev */}
      <button
        onClick={() => setCurrentPage(prev => prev - 1)}
        disabled={currentPage === 1}
      >
        Prev
      </button>

      {/* 🔢 Page Numbers */}
      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;

        return (
          <button
            key={index}
            onClick={() => setCurrentPage(page)}
            style={{
              background: currentPage === page ? "#4c7cff" : "#fff",
              color: currentPage === page ? "#fff" : "#000",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          >
            {page}
          </button>
        );
      })}

      {/* ➡️ Next */}
      <button
        onClick={() => setCurrentPage(prev => prev + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>

    </div>
  );
}

export default Pagination;