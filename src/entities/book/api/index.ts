import { Request } from '/src/shared/utils'


export function getBooks() {
	return Request("GET", "Book").then(res => res.ok ? res.json() : []);
}

export function getBooksEx(body) {
	console.log(body)
	return Request("POST", "Book", {}, body).then(res => res.ok ? res.json() : []);
}

export function getBook(id: number) {
	return Request("GET", `Book/${id}`).then(res => res.ok ? res.json() : null);
}

export function getLanguages() {
	return Request("GET", "Language").then(res => res.ok ? res.json() : []);
}

export function getLanguage(id: number) {
	return Request("GET", `Language/${id}`).then(res => res.ok ? res.json() : null);
}

export function getGenres() {
	return Request("GET", "Genre").then(res => res.ok ? res.json() : []);
}

export function getGenre(id: number) {
	return Request("GET", `Genre/${id}`).then(res => res.ok ? res.json() : null);
}