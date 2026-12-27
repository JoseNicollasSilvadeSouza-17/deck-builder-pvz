import useFetch from "../hooks/useFetch";
import type { Url } from "../shared/types/Url";

// TODO: Criar type depois
import type { Plant } from "../../../backend/src/shared/types/Plant.type";
import { toCapitalizeAndSpace } from "../utils/array";

const url: Url = "http://localhost:3000/api/v1/plants/";

export default function Home() {
	const { data } = useFetch<Plant[]>(url);

	return (
		<>
			<section className="app__hero">
				<h2 className="app__title">Monte seu Deck</h2>

				<p className="app__text">Crie sua melhor equipe de plantas!</p>
			</section>

			<div className="app__create">
				<section className="app__deck">
					<form className="app__form">
						<label htmlFor="name" className="app__label">
							Name:
							<input className="app__input" id="name" type="text" />
						</label>
					</form>
				</section>

				<section className="app__cards">
					<ul className="app__deck">
						{data?.map((plant) => (
							<li
								className={`app__item app__item--${plant.family[0].toLowerCase()}`}
								key={plant.id}
							>
								<span className="app__name">
									{plant.id}-{plant.name}
								</span>

								<p className="app__cost">{plant.cost.sun} sóis</p>

								{/* {plant.sizeTile !== null && (
							<p className="app__size-tile">
								Espaço de quadrado: {plant.sizeTile}
							</p>
						)} */}
								<p className="app__recharge">
									⏳ {toCapitalizeAndSpace(plant.recharge.toLowerCase())}
								</p>
							</li>
						))}
					</ul>
				</section>
			</div>
		</>
	);
}
