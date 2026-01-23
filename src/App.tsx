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
      Team Color
      <TeamBox/>
      No Show
      <Checkbox/>
      _______________________________________
      <div className="title">AUTO</div>
      <TallySet/>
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

export function TeamBox() {
  return(
    <div className="row">
      <input
        type="checkbox"
        className="checkboxB"
      />
      <div className="checkboxSpacer"/>
      <input
        type="checkbox"
        className="checkboxR"
      />
    </div>
  )
}

export function Checkbox() {
  return(
      <input
        type="checkbox"
        className="checkboxG"
      />
  )
}

export function TallySet() {
  return(
    <div className="row">
      <button className="tallyButton"/>
    </div>
  )
}

export default App;
