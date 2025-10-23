const Logo = (src) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "10px",
        alignItems: "center",
        width: "100px",
      }}
    >
      <img src={src.first} style={{ width: "40px", height: "40px" }} />
      <span> vs </span>
      <img src={src.second} style={{ width: "40px", height: "40px" }} />
    </div>
  );
};

export default Logo;
