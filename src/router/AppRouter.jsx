import { Routes, Route } from "react-router-dom";
import { publicRoutes } from "./routes";

function AppRouter() {
  return (
    <Routes>
      {publicRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={route.element}
        />
      ))}
    </Routes>
  );
}

export default AppRouter;