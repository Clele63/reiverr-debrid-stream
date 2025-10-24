// import { generateApi } from 'swagger-typescript-api';
import './app.css';
import App from './App.svelte';
import { mount } from 'svelte';

// if (import.meta.env.MODE === 'development') {
// 	console.log('Generating API');
// 	generateApi({
// 		name: 'reiverr.openapi.ts',
// 		url: 'https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json',
// 		output:
// 			require.main.path
// 		// generateClient: true,
// 		// generateRouteTypes: false,
// 		// sortTypes: true,
// 		httpClientType: 'axios'
// 	});
// }

const app = mount(App, {
	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	// @ts-expect-error
	target: document.getElementById("app")
});

export default app;
