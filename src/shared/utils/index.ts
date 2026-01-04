


export function Request(method, controller, params={}, body={}) {
	let methodUp = method.toUpperCase();
	let url = new URL(controller, `${import.meta.env.VITE_BACK_HOST}/api/`);
	url.search = new URLSearchParams(params);

	const req = {
		mode: "cors",
		headers: {
			"Content-Type": "application/json"
		},
		method: method,
	}
	if (methodUp != "GET" && methodUp != "HEAD")
		req["body"] = JSON.stringify(body)

	return fetch(url.href, req)
	.then(response => {
		if (!response.ok) {
			console.log(response)
			console.log(response.text())
			throw new Error('Network response was not ok: ' + response.statusText);
		}
		return response.json();
	})
}