import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./store.js";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddCustomer from "./AddCustomer.jsx";
import NotFound from "./NotFound.jsx";
import CustomerList from "./CustomerList.jsx";
import EditCustomer from "./EditCustomer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<CustomerList />} />
            <Route path="/add" element={<AddCustomer />} />
            <Route path="/edit/:id" element={<EditCustomer />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
