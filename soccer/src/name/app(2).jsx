import Name from "./name/Name";

function App() {
  return (
    <>
      <Name
        name={"유나"}
        func={() => {
          console.log("유나 ㅎㅇㅎㅇ");
        }}
      />

      <Name
        name={"숑"}
        func={() => {
          alert("숑이 귀여워");
        }}
      />

      <Name
        name={"콩"}
        func={() => {
          console.log("콩이 깜찍해");
        }}
      />
    </>
  );
}

export default App;
