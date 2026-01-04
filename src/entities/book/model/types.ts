



export type TLanguage = {
	id: number;
	name: string;
	short_name: string;
}


export type TBook = {
	id: number;
	isbn: string;
	title: string;
	image: string;
	file: string;
	publish_year: number;
	publisher_id: number;
	language_id: number;
}

export type TGenre = {
	id: number;
	name: string;
}