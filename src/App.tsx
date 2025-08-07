import type { JSX } from "react";
import "./App.css";
import KeepLink from "./Components/KeepLink";

function App(): JSX.Element {
  return (
    <>
      <div className="w-[400px] min-h-screen flex items-start justify-center">
        <KeepLink />
      </div>
    </>
  );
}

export default App;
