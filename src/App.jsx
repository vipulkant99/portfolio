import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { loadVersionTwo, VERSION_ONE, VERSION_TWO } from "./util/version";
import LoadingPage from "./v1/Loading/LoadingPage";
import Home from "./v1/Home/Home";
import { DarkModeProvider } from "./v1/Home/hook/DarkModeContext";
import PageNotFound from "./v1/PageNotFound";

const HomeV2 = lazy(loadVersionTwo);

function App() {
  return (
    <DarkModeProvider>
      <BrowserRouter>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<LoadingPage />} />
            <Route path={VERSION_ONE} element={<Home />} />
            <Route path={VERSION_TWO} element={<HomeV2 />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </DarkModeProvider>
  );
}

export default App;
