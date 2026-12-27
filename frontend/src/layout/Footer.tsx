import { Copyright } from "@/components/common/Copyright";
import { currentYear } from "@/utils/dates";

const author = "José Nícollas Silva de Souza";

export function Footer() {
  return (
    <footer>
      <Copyright dateTime={currentYear} author={author} />
    </footer>
  );
}
