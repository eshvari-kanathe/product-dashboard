import Navbar from "./pages/dashboard/Navbar";
import { ToastContainer } from "react-toastify";
import AppRoute from "./routes/AppRoute";

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <AppRoute/>
    </div>
  );
};

export default App;
