import { BrowserRouter } from "react-router-dom";
import "./App.css";
import AppRouter from "./presentation/router/AppRouter";

function App() {
  return (
    <>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </>
  );
}

export default App;
