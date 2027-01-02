import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoadingPage from "./v1/Loading/LoadingPage";
import Home from "./v1/Home/Home";
import { DarkModeProvider } from "./v1/Home/hook/DarkModeContext";
import PageNotFound from "./v1/PageNotFound";

function App() {
  return (
    <DarkModeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoadingPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </DarkModeProvider>
  );
}

export default App;
