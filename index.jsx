import App from "./App";
import Home from "./components/Home";
import Error from "./components/Error";
import { createRoot } from "react-dom/client";
import ContactUs from "./components/ContactUs";
import CountryDetail from "./components/CountryDetail";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement : <Error />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/ContactUs", element: <ContactUs /> },
      { path: "/:country", element: <CountryDetail/> },
      { path: "/introduction", element: <h2>Hi this is Shobhit Sharma</h2> },
    ],
  },
]);
const root = createRoot(document.querySelector("#root"));
root.render(<RouterProvider router={router} />);
