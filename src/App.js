import { useState } from "react";
import "./App.css";
import Harcerr from "./Harcerr";
import Skizb from "./Skizb";
import bgImage from "./armenian-history-bg.png";

function App() {
  const [skizb, setSkizb] = useState(false);

  return (
    <div
      className={!skizb ? "intro-page" : ""}
      style={
        !skizb
          ? {
              backgroundImage: `linear-gradient(rgba(40, 25, 15, 0.3), rgba(40, 25, 15, 0.4)), url(${bgImage})`,
            }
          : undefined
      }
    >
      {!skizb ? <Skizb setSkizb={setSkizb} /> : <Harcerr />}
    </div>
  );
}

export default App;