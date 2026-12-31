import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoadingPage from "./screens/Loading/LoadingPage";
import Home from "./screens/Home/Home";
import { DarkModeProvider } from "./screens/Home/hook/DarkModeContext";
import PageNotFound from "./screens/PageNotFound";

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
