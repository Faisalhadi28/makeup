import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Template from "../Template";
import Wishlist from "../pages/Wishlist";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      { path: "/", element: <App /> },
      { path: "/wishlist", element: <Wishlist /> },
    ],
  },
]);
