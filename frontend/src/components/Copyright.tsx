import { Time } from "./ui/Time";
import { currentYear } from "../utils/date";

export default function Copyright() {
	return (
		<small className="footer__copyright">
			Copyright &copy; <Time dateTime={currentYear} /> José Nícollas Silva de
			Souza - Todos os direitos reservados.
		</small>
	);
}
