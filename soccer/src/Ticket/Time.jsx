const Time = (props) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "4px",
        width: "100px",
      }}
    >
      <span style={{ fontSize: "24px" }}>{props.date}</span>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: "8px",
          lineHeight: "10px",
          marginTop: "3px",
        }}
      >
        <span>{props.days}</span>
        <span>{props.times}</span>
      </div>
    </div>
  );
};

export default Time;
