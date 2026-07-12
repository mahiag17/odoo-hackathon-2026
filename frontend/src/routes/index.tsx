import { RouteObject } from "react-router-dom";
import { DashboardPage } from "../pages/DashboardPage";
import { DriversPage } from "../pages/DriversPage";

export const routes: RouteObject[] = [
  { path: "/dashboard", element: <DashboardPage /> },
  { path: "/drivers", element: <DriversPage /> },
];
