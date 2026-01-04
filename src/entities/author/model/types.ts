



export type TAuthor = {
	id: number;
	image: string;
	first_name: number;
	sur_name: number;
	last_name: number;
}

export type TBookAuthors = {
	author_id: number;
	book_id: number;
}

export type TGenre = {
	id: number;
	name: string;
}

export type TBookGenre = {
	genre_id: number;
	book_id: number;
}