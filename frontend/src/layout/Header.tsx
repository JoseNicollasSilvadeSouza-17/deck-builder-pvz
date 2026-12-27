import Themes from "../components/ui/Themes";

export function Header() {
	return (
		<header className="header">
			<h1 className="header__title">Deck Builder PvZ</h1>

			<nav className="header__nav">
				<ul className="header__menu">
					<li className="header__item">Home</li>
					<li className="header__item">Decks</li>
					<li className="header__item">Plants</li>
					<li className="header__item">About</li>
				</ul>
			</nav>

			<section className="header__config">
				<Themes />

				<div className="header__separator">|</div>

				<button className="header__user">
					Dave Doidão
				</button>
			</section>
		</header>
	);
}
