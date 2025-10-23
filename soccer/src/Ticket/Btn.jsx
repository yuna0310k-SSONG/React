const Btn = ({ text, date }) => {
  const btnStyle = {
    open: {
      color: "white",
      backgroundColor: "#fa2828",
      border: "none",
      borderRadius: "5px",
      padding: "0px 30px",
      width: "150px",
    },
    unopen: {
      color: "grey",
      backgroundColor: "#EBEBEB",
      border: "none",
      borderRadius: "5px",
      padding: "0px 20px",
      fontSize: "8px",
      whiteSpace: "pre-line",
      width: "150px",
    },
  };
  const innerText = {
    open: "예매하기",
    unopen: `${date}\n오픈예정`,
  };
  return <button style={btnStyle[text]}>{innerText[text]}</button>;
};

export default Btn;
