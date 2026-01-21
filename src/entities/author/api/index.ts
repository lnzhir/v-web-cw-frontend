import { Request } from '/src/shared/utils'


export function getAuthors() {
	return Request("GET", "Author").then(res => res.json());
}

export function getAuthor(id: number) {
	return Request("GET", "Author", {id: number}).then(res => res.json());
}