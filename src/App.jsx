import Router from "./app/router";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// استيراد الإعدادات والـ Provider
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n"; // تأكدي أن المسار لملف i18n.js صحيح


function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider>
        <Router />
        <ToastContainer />
      </AuthProvider>
    </I18nextProvider>
  );
}

export default App;