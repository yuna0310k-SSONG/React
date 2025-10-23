import Logo from "./Logo";
import Match from "./Match";
import Time from "./Time";
import Location from "./Location";
import Btn from "./Btn";

function Tickets({ data }) {
  const style = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    gap: "50px",
    maxWidth: "900px",
    margin: "0px auto",
    padding: "15px 0px",
    borderBottom: "1px solid #EBEBEB",
  };

  return (
    <>
      {data.map((v) => (
        <section style={style}>
          <Time date={v.time.date} days={v.time.days} times={v.time.times} />
          <Logo first={v.logo.first} second={v.logo.second} />
          <Match first={v.match.first} second={v.match.second} />
          <Location place={v.location} />
          <Btn text={v.btn.text} date={v.btn.date} />
        </section>
      ))}
    </>
  );
}

export default Tickets;
