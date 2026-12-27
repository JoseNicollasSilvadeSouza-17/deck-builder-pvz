const toCapitalizeAndSpace = (text: string) => {
	return text
		.replace(/[_]+/g, " ")
		.trim()
		.replace(/\b\w/g, (char) => char.toUpperCase());
};

export { toCapitalizeAndSpace };
