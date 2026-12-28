import type { Plant } from "../../../../backend/src/shared/types/Plant.type";

interface ListProps {
	data?: Plant[];
	limit?: number | undefined;
	className: string;
	classItems?: string;
}

export function List({ data, limit, className, classItems }: ListProps) {
	return (
		<ul className={className}>
			{data?.slice(0, limit).map((plant) => (
				<li key={plant.id} className={classItems}>
					<span>{plant.name}</span>

					<p>{plant.cost.sun}</p>
				</li>
			))}
		</ul>
	);
}
