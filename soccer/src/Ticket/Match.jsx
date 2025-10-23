const Match = ({ first, second }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        lineHeight: "15px",
        width: "100px",
      }}
    >
      <button
        style={{
          fontSize: "7px",
          color: "orange",
          backgroundColor: "white",
          border: "0.5px solid orange",
          borderRadius: "10px",
        }}
      >
        최소표대기
        <i class="ri-arrow-right-s-line"></i>
      </button>
      <div
        style={{
          fontSize: "12px",
          display: "flex",
          gap: "3px",
        }}
      >
        <span style={{ fontSize: "10px", fontWeight: 600 }}>{first}</span>
        <span style={{ opacity: 0.7 }}>vs</span>
        <span style={{ fontSize: "10px", fontWeight: 600 }}>{second}</span>
      </div>
    </div>
  );
};

export default Match;
