import { useState } from "react";

interface Props {
	counter: number;
	addCounter: () => {};
	subCounter: () => {};
}

const useCounter = (counter: number): Props => {
	const [data, setData] = useState();

	...

	return { counter };
}

export default useCounter;