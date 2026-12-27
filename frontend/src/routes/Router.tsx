import { Routes, Route } from "react-router";
import Layout from "@/layout/Layout";
import { Home } from "@/pages/Home";
import { Error404 } from "@/components/errors/Error404";

export function Router() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
