import Router from "./app/router";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider>
        {/* الـ Router هنا يحتوي على مسارات مثل /product/:id */}
        <Router />
        <ToastContainer position="top-right" autoClose={3000} />
      </AuthProvider>
    </I18nextProvider>
  );
}

export default App;