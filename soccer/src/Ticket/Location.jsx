const Location = ({ place }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "9px",
        padding: "10px",
        width: "100px",
      }}
    >
      {place}
    </div>
  );
};

export default Location;
