import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import StepLayout from "./StepLayout";
import Step1 from "./step1";
import Step2 from "./step2";
import Step3 from "./step3";
import Step4 from "./step4";
import { ConformPage } from "./ConformPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/steps" element={<StepLayout />}>
          <Route index element={<Step1 />} />
          <Route path="step2" element={<Step2 />} />
          <Route path="step3" element={<Step3 />} />
          <Route path="step4" element={<Step4 />} />
        </Route>
        <Route path="conformation" element={<ConformPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
