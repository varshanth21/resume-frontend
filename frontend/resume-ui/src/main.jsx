import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { ResumeProvider } from "./store/ResumeContext";
import { AuthProvider } from "./auth/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <ResumeProvider>
      <App />
    </ResumeProvider>
  </AuthProvider>
);
