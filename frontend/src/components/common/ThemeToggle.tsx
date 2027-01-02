import { useTheme } from "../theme-provider";
import { Button } from "../ui/button";

import type { ThemeImage } from "@/shared/types/theme.type";
import Sunflower from "@/assets/sunflower.webp";
import TwinSunflower from "@/assets/twin-sunflower.webp";
import Sunshroom from "@/assets/sun-shroom.webp";
import { getRandom } from "@/utils/random";

const lightThemeImage: ThemeImage[] = [
	{
		src: Sunflower,
		alt: "Girassol",
	},
	{
		src: TwinSunflower,
		alt: "Girassol Gêmeo",
	},
];

// const darkThemeImage: ThemeImage[] = [
// 	{
// 		src: Sunshroom,
// 		alt: "Solargumelo",
// 	},
// ];

export function ThemeToggle() {
	const { setTheme } = useTheme();

	const hasThemeToggle = () => {
		const isDark = document.documentElement.classList.contains("dark");
		setTheme(isDark ? "light" : "dark");
	};

	const randomImage = getRandom({
		min: 0,
		max: 1,
	});

	const plantImage =
		randomImage === 0 ? lightThemeImage[0] : lightThemeImage[1];

	return (
		<Button className="border-0" variant="outline" size="icon" onClick={hasThemeToggle}>
			{
				<img
					className="dark:hidden"
					src={plantImage.src}
					alt={plantImage.alt}
				/>
			}
			{<img className="hidden dark:block" src={Sunshroom} alt="Solargumelo" />}
		</Button>
	);
}
