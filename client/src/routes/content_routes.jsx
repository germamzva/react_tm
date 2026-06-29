import { Routes, Route } from "react-router";

// protected route
import ProtectedRoute from "../routes/protectedRoutes";

// pages
import Task from "../pages/Task";
import Employees from "../pages/Employees";
import Salaries from "../pages/Salaries";
import Auth from "../pages/Auth";
import Profile from "../pages/Profile";
import TaskView from "../pages/TaskView";
 
export function ContentRoutes() {
  return (
    <Routes>
      {/* auth ( login and register ) */}
      <Route path="/auth" element={<Auth />} />

      {/* protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Task />} />
        <Route path="/task/:id" element={<TaskView />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/salaries" element={<Salaries />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}
