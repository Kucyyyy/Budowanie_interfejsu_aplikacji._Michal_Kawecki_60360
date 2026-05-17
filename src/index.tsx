import React from "react";
import ReactDOM from "react-dom/client";
import App from "./Zadanie1_Katalog_Wydarzen";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
