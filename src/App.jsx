import { useState } from "react";
import { evaluate } from "mathjs"

function App() {
  const buttons = [
    ["7", "8", "9", "÷"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["C", "0", "=", "/"],
  ];
  const [display, setDisplay] = useState("0");

/*function handleButtonClick(button) {
  if (button === "C") {
    setDisplay("0");
  } else if (button === "=") {
    setDisplay(String(evaluate(display)));
  } else if (display === "0") {
    setDisplay(button);
  } else {
    setDisplay((previous) => previous + button);
  }
}
  */
  function handleButtonClick(button) {
    switch (button) {
      case "C":
        setDisplay("0");
        break;

      case "=":
        setDisplay(String(evaluate(display)));
        break
      
      default:
        if(display === "0"){
          setDisplay(button);
        } else {
          setDisplay((previous) => previous + button);
        }      
        break
    }
  }

  return (
    <>
      <div className="container bg-dark text-white rounded-4 p-3 mt-5 fs-2 text-center border border-primary-subtle">
        {/*Calculator display*/}
        <h1>Calculator</h1>
        <div className="bg-secondary rounded">
          <h1>{display}</h1>
        </div>
        {/**Rows and columns */}
        <div className="d-flex flex-column gap-2">
          {/*inject array of buttons*/}
          {buttons.map((row, index) => (
            <div
              key={index}
              className="btn-group btn-group-lg w-100"
              role="group"
            >
              {row.map((button) => (
                <button
                  key={button}
                  className="btn btn-primary"
                  onClick={() => handleButtonClick(button)}
                >
                  {button}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
