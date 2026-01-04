import { Request } from '/src/shared/utils'


export function getAuthors() {
	return Request("GET", "Author");
}

export function getAuthor(id: number) {
	return Request("GET", "Author", {id: number});
}