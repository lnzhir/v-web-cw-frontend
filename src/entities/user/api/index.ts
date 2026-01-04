import { Request } from '/src/shared/utils'




export function login(email: string, password: string) {
	return Request("POST", "Login", {}, {email: email, password: password});
}

export function getFavorites(user_id) {
	return Request("GET", `Favorite/${user_id}`);
}

export function addFavorite(user_id, book_id) {
	return Request("POST", 'Favorite', {}, {user_id: user_id, book_id: book_id});
}

export function removeFavorite(user_id, book_id) {
	return Request("DELETE", 'Favorite', {}, {user_id: user_id, book_id: book_id});
}