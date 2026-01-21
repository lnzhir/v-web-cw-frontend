import { Request } from '/src/shared/utils'



export function refreshTokensReq(token: string) {
	return Request("POST", `auth/Refresh`, {}, {token: token}).then(res => res.ok ? res.json() : null);
}

export function login(email: string, password: string) {
	return Request("POST", "auth/Login", {}, {email: email, password: password}).then(res => res.ok ? res.json() : null);
}

export function getFavorites(token: string) {
	return Request("GET", `Favorite/${token}`).then(res => res.ok ? res.json() : []);
}

export function addFavorite(token: string, book_id: number) {
	return Request("POST", 'Favorite', {}, {token: token, book_id: book_id}).then(res => res.ok);
}

export function removeFavorite(token: string, book_id: number) {
	return Request("DELETE", 'Favorite', {}, {token: token, book_id: book_id}).then(res => res.ok);
}

// export function getFavorites(user_id) {
// 	return Request("GET", `Favorite/${user_id}`);
// }

// export function addFavorite(user_id, book_id) {
// 	return Request("POST", 'Favorite', {}, {user_id: user_id, book_id: book_id});
// }

// export function removeFavorite(user_id, book_id) {
// 	return Request("DELETE", 'Favorite', {}, {user_id: user_id, book_id: book_id});
// }