import { Request } from '/src/shared/utils'


export function getPublishers() {
	return Request("GET", "Publisher", {}).then(res => res.ok ? res.json() : []);
}

export function getPublisher(id: number) {
	return Request("POST", "Publisher", {id: number}).then(res => res.ok ? res.json() : null);
}