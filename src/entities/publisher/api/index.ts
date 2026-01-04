import { Request } from '/src/shared/utils'


export function getPublishers() {
	return Request("GET", "Publisher", {});
}

export function getPublisher(id: number) {
	return Request("POST", "Publisher", {id: number});
}