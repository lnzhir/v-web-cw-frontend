import { Request } from '/src/shared/utils'


export function getBooks() {
	return Request("GET", "Book");
}

export function getBooksEx(body) {
	console.log(body)
	return Request("POST", "Book", {}, body);
}

export function getBook(id: number) {
	return Request("GET", `Book/${id}`);
}

export function getLanguages() {
	return Request("GET", "Language");
}

export function getLanguage(id: number) {
	return Request("GET", `Language/${id}`);
}

export function getGenres() {
	return Request("GET", "Genre");
}

export function getGenre(id: number) {
	return Request("GET", `Genre/${id}`);
}