import { useState } from "react";
import "./App.css";
import LineageForm from "./components/LineageForm.jsx";
import GenerateShareCode from "./components/GenerateShareCode.jsx";
import ShareComparePage from "./pages/ShareComparePage.jsx";
import ComparePage from "./pages/ComparePage.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <LineageForm />
      <GenerateShareCode />
      <ShareComparePage />
      <ComparePage />
    </div>
  );
}

export default App;
