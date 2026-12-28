import useFetch from "@/hooks/useFetch";
import type { Plant } from "../../../backend/src/shared/types/Plant.type";
import { List } from "@/components/common/List";
import { url } from "../utils/constants";

export function Home() {
	const { data } = useFetch<Plant[]>(url);

	return (
		<>
			<section className="app__hero flex flex-col items-center justify-between">
				<h2 className="app__title">Monte seu Deck</h2>

				<p>Teste, crie e compartilhe a melhor equipe de Plantas!</p>
			</section>

			<section className="app__plants bg-blue-500 p-2">
				<List
					className="grid grid-cols-3"
					data={data}
					limit={9}
				/>
			</section>
		</>
	);
}
