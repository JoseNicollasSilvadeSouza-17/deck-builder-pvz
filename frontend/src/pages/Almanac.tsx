import { List } from "@/components/common/List";
import useFetch from "@/hooks/useFetch";
import type { Plant } from "../../../backend/src/shared/types/Plant.type";
import { url } from "@/utils/constants";

export function Almanac() {
	const { data } = useFetch<Plant[]>(url);

	return (
		<>
			<h2 className="app__title">Almanac</h2>

			<section className="app__plants">
				<List
					className="grid grid-cols-4 gap-2 lg:grid-cols-7"
					classItems={`
						flex
						flex-col
						justify-between
						items-end
						bg-[url(../assets/background-seed-packet.png)] bg-cover
						bg-center 
						bg-no-repeat 
						aspect-video 
						text-black 
						p-2`}
					data={data}
				/>
			</section>
		</>
	);
}
