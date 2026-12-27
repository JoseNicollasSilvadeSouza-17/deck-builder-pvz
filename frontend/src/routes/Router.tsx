import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router";
import Layout from "../layout/Layout";
import { Error404 } from "../components/Error404";
import { Loading } from "../components/ui/Loading";

const Home = lazy(() => import("../pages/Home"));

export default function Router() {
	return (
		<>
			<Routes>
				<Route element={<Layout />}>
					<Route
						path="/"
						element={
							<Suspense fallback={<Loading />}>
								<Home />
							</Suspense>
						}
					/>
					<Route path="/*" element={<Error404 />} />
				</Route>
			</Routes>
		</>
	);
}
