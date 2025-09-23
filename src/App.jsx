import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import SignUpPage from "./pages/SignUpPage";
import ProtectedRoute from "./components/ProtectedRote";
import { Route, Routes, Navigate } from "react-router-dom";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login"></Navigate>}></Route>
      <Route path="/login" element={<LoginPage></LoginPage>}></Route>
      <Route path="/signuppage" element={<SignUpPage></SignUpPage>}></Route>

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage></DashboardPage>
          </ProtectedRoute>
        }
      ></Route>
    </Routes>
  );
};
export default App;
