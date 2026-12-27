import useFetch from "@/hooks/useFetch";
import type { Plant } from "../../../backend/src/shared/types/Plant.type";
import type { Url } from "@/shared/types/url.type";

const url: Url = "http://localhost:3000/api/v1/plants/";

export function Home() {
  const { data } = useFetch<Plant[]>(url);

  return (
    <>
      <section className="app__hero flex flex-col items-center justify-between">
        <h2 className="text-2xl">Monte seu Deck</h2>

        <p>Teste, crie e compartilhe a melhor equipe de Plantas!</p>
      </section>

      <section className="app__plants bg-blue-500 p-2">
        <ul className="grid grid-cols-3">
          {data?.slice(0, 9).map((plant) => (
            <li key={plant.id}>
              <span>Nome: {plant.name}</span>

              <p>Sóis: {plant.cost.sun}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
