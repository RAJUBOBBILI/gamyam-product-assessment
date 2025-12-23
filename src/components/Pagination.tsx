interface Props {
  total: number;
  perPage: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const Pagination: React.FC<Props> = ({
  total,
  perPage,
  currentPage,
  setCurrentPage
}) => {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      {Array.from({ length: totalPages }).map((_, i) => (
        <button
          key={i}
          onClick={() => setCurrentPage(i + 1)}
          style={{
            marginRight: "5px",
            fontWeight: currentPage === i + 1 ? "bold" : "normal"
          }}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
