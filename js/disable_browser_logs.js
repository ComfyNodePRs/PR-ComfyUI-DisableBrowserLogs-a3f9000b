import { app } from "../../scripts/app.js";

app.registerExtension({
	name: "comfy.disablebrowserlogs",
	async setup()
	{
		console.log("Disabling logs...");
		console.log = () => { };
		console.error = () => { };
		console.warn = () => { };
		console.info = () => { };
		console.debug = () => { };
	},
});