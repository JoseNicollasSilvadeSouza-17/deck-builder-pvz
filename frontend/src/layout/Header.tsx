import { Link } from "react-router";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Users } from "lucide-react";
import { ThemeToggle } from "@/components/common/ThemeToggle";

const imgPlaceholder = "";

export function Header() {
	return (
		<header className="flex w-full items-center justify-between gap-2 pt-2">
			<h1 className="text-3xl lg:text-[2.5rem]">
				Deck Builder Plant's Vs. Zombies
			</h1>

			<nav>
				<ul className="flex gap-2">
					<li>
						<Link to="/">Home</Link>
					</li>
					<li>
						<Link to="/decks">Decks</Link>
					</li>
					<li>
						<Link to="/almanac">Almanac</Link>
					</li>
					<li>
						<Link to="/about">About</Link>
					</li>
				</ul>
			</nav>

			<section className="flex items-center gap-2">
				<ThemeToggle />

				<div className="h-6 w-[0.065rem] bg-gray-300 dark:bg-gray-600" />

				<Avatar>
					<AvatarImage src={imgPlaceholder} />
					<AvatarFallback>
						<Users size={20} />
					</AvatarFallback>
				</Avatar>
			</section>
		</header>
	);
}
