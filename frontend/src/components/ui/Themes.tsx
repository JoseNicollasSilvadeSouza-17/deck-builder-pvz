/*
	TODO: Criar temas para light (diurno) e dark (noturno).

	Diurno:

	- Girassol
	- Girassol Gêmeo
	- Feijão Solar
	- Tomate Solar
	- Esclarecimenta

	Noturno:

	- Solargumelo/Ensolargumelo
	- Platerna
	- Flor-da-Lua
	- Feijão Lunar
*/

import sunshroom from "../../assets/sun-shroom.webp";
import sunflower from "../../assets/sunflower.webp";

const lightThemes = [
	{
		src: sunflower,
		alt: "Plant Sunflower",
	},
];

const darkThemes = [
	{
		src: sunshroom,
		alt: "Shroom Sun-Shroom",
	},
];

export default function Themes() {
	return (
		<>
			<button className="header__theme" type="button">
				<img
					className="header__img"
					src={lightThemes[0].src}
					alt={darkThemes[0].alt}
				/>
			</button>
		</>
	);
}
