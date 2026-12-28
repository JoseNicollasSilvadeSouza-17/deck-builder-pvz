import useFetch from "@/hooks/useFetch";
import { url } from "@/utils/constants";
import { CornerDownLeft } from "lucide-react";
import type { Plant } from "../../../backend/src/shared/types/Plant.type";

export function About() {
	const { data } = useFetch<Plant[]>(url);

	return (
		<>
			<section className="app__hero">
				<h2 className="app__title">Sobre</h2>

				<p>
					O projeto Deck Builder PvZ é um editor de decks e catálogo de plantas
					online para a franquia de Plant's Vs. Zombies. Desenvolva combinações
					personalizadas de sementes, filtre plantas por nome, custo de sóis ou
					sistema de suporte de vida{" "}
					<sup>
						<a href="#refOne" id="quoteOne">
							[1]
						</a>
					</sup>
					, habilidades, família ou atributos e organize suas estratégias entre
					jogos oficiais e mods.
				</p>

				<p>
					O projeto utilizar modificação no catálogo inspirado no{" "}
					<strong>PvZ Reflourished</strong> para mantém uma melhor organização e
					evitando duplicações.
				</p>

				<p>Todas as plantas que estão sendo usadas:</p>

				<ol className="grid grid-cols-3">
					{data?.map((plant) => (
						<li className="app__list-decimal" key={plant.id}>{plant.name}</li>
					))}
				</ol>
			</section>

			<footer>
				<ol>
					<li className="app__list-decimal" id="refOne">
						Mecânica que substitui os sóis no mundo Base LunarZ de PvZ 2 chinês.
						<a href="#quoteOne">
							<CornerDownLeft />
						</a>
					</li>
				</ol>
			</footer>
		</>
	);
}
