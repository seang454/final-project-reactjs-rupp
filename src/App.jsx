import "./App.css";
import Dashboard from "./page/Dashboard";
import RootLayout from "./layouts/RootLayout";
import { Routes, Route } from "react-router-dom";
import AppsPage from "./page/Apps";
import File from "./page/File";
import CommunityPage from "./page/Community";
import NotFoundPage from "./page/NotFound";
import ResourcesPage from "./page/Resources";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/files" element={<File />} />
        <Route path="/apps" element={<AppsPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
      </Route>
      <Route path="/community" element={<CommunityPage />} />
       <Route path="*" element={<NotFoundPage/>} />
    </Routes>
  );
}

export default App;
