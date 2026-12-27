import { Link } from "react-router";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Users } from "lucide-react";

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

      <Avatar>
        <AvatarImage src={imgPlaceholder} />
        <AvatarFallback>
          <Users size={20} />
        </AvatarFallback>
      </Avatar>
    </header>
  );
}
