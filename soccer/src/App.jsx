import Tickets from "./Ticket/Tickets";

function App() {
  const data = [
    {
      time: { date: "10.25", days: "(토)", times: "14:00" },
      logo: { first: "FC유나.png", second: "FCkong.png" },
      match: { first: "FC유나", second: "FC콩" },
      location: "전주 월드컵경기장",
      btn: { text: "open" },
    },
    {
      time: { date: "11.08", days: "(토)", times: "16:30" },
      logo: { first: "FC유나.png", second: "FCssong.png" },
      match: { first: "FC유나", second: "FC숑" },
      location: "전주 월드컵경기장",
      btn: { text: "unopen", date: "2025.11.03 11:00" },
    },
    {
      time: { date: "11.30", days: "(일)", times: "11:30" },
      logo: { first: "FCkong.png", second: "FCssong.png" },
      match: { first: "FC콩", second: "FC숑" },
      location: "전주 월드컵경기장",
      btn: { text: "unopen", date: "2025.11.25 14:00" },
    },
  ];
  return <Tickets data={data} />;
}

export default App;
