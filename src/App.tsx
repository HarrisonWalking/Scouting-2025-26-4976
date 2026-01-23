import "./index.css";

export function App() {
  return (          
    <div className="screen">
      <div className="title">HOME PAGE</div>
      <StartBut/>
      <SettBut/>
      <QrBut/>
      _______________________________________
      <div className="title">PRE-GAME</div>
      <TextBox/>
      <TextBox/>
    </div>
  );
}
export function StartBut() {
  return(
   <button className="navBut">
        Start Scouting
    </button>

  );
}

export function SettBut() {
  return(
    <button className="navBut">
      Settings
    </button>
  )
}

export function QrBut() {
  return(
    <button className="navBut">
      Scan QR
    </button>
  )
}

export function TextBox() {
  return(
    <input
      type="text"
      placeholder={"Tooltip"}
      className="inputText"
    />
  )
}

export default App;
