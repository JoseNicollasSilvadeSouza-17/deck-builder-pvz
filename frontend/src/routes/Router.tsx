import { Routes, Route } from "react-router";
import Layout from "@/layout/Layout";
import { Home } from "@/pages/Home";
import { Almanac } from "@/pages/Almanac";
import { About } from "@/pages/About";
import { Error404 } from "@/components/errors/Error404";

export function Router() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route path="/" element={<Home />} />
				<Route path="/almanac" element={<Almanac />} />
				<Route path="/about" element={<About />} />
				<Route path="/*" element={<Error404 />} />
			</Route>
		</Routes>
	);
}
