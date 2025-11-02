import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route
        element={<h1 className="text-3xl font-bold underline">Hello world!</h1>}
        path="/"
      />
    </Routes>
  );
}

export default App;
