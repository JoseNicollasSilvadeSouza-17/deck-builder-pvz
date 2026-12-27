import Copyright from "../components/Copyright";

export function Footer() {
	return (
		<footer className="footer">
			<h2 className="footer__title">Deck Builder PvZ</h2>

			<Copyright />

			<ul className="footer__list">
				<li className="footer__item">Termos</li>
				<li className="footer__item footer__item--disc">Privacidade</li>
				<li className="footer__item footer__item--disc">Contato</li>
			</ul>
		</footer>
	);
}
