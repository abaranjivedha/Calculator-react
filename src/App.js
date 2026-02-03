import { useState } from "react";

function App() {
  const [value, setValue] = useState("");

  const handleClick = (input) => {
    setValue(value + input);
  };

  const calculateResult = () => {
    try {
      setValue(eval(value).toString());
    } catch {
      setValue("Error");
    }
  };

  const clearAll = () => {
    setValue("");
  };

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "300px" }}>
        <h3 className="text-center mb-3">Calculator</h3>
        
        <input
        type="text"
        className="form-control mb-3 text-end fw-bold"
        style={{
          borderColor: "lightgray",
        }}
        value={value}
        readOnly
      />

        <div className="row g-2">
          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+","="]
            .map((btn, i) => (
              <div className="col-3" key={i}>
                <button
                  className={`btn w-100 ${
                    btn === "=" ? "btn-success" : "btn-primary"
                  }`}
                  onClick={() =>
                    btn === "=" ? calculateResult() : handleClick(btn)
                  }
                >
                  {btn}
                </button>
              </div>
            ))}
        </div>

        <button
          className="btn btn-danger w-100 mt-2"
          onClick={clearAll}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default App;
