import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-xl p-6 fixed left-0 top-0 bottom-0">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Owner Panel
        </h2>

        <nav className="flex flex-col space-y-3">
          <Link
            to="/owner"
            className={`p-2 rounded-lg transition ${
              location.pathname === "/owner"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            Dashboard
          </Link>

          <Link
            to="/owner/add-room"
            className={`p-2 rounded-lg transition ${
              location.pathname === "/owner/add-room"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            Add Room
          </Link>

          <Link
            to="/owner/list-room"
            className={`p-2 rounded-lg transition ${
              location.pathname === "/owner/list-room"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            List Room
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
