import { app } from "../../scripts/app.js";

const DISABLED_METHODS = ["log", "error", "warn", "info", "debug", "trace"];
const NOOP = () => { };

let console_ref = globalThis.console;
const original_log = console_ref?.log ? console_ref.log.bind(console_ref) : null;

function disable_console_methods(target)
{
	if (!target)
	{
		return;
	}

	for (const method of DISABLED_METHODS)
	{
		try
		{
			Object.defineProperty(target, method,
			{
				value: NOOP,
				writable: false,
				configurable: false,
			});
		}
		catch (error)
		{
			try
			{
				target[method] = NOOP;
			}
			catch (inner_error)
			{
			}
		}
	}
}

function lock_console_reference()
{
	try
	{
		Object.defineProperty(globalThis, "console",
		{
			get()
			{
				return console_ref;
			},
			set(value)
			{
				if (value && value !== console_ref)
				{
					console_ref = value;
					disable_console_methods(console_ref);
				}
			},
			configurable: false,
		});
	}
	catch (error)
	{
	}
}

disable_console_methods(console_ref);
lock_console_reference();

app.registerExtension({
	name: "comfy.disablebrowserlogs",
	async setup()
	{
		if (original_log)
		{
			original_log("Disabling logs...");
		}
	},
});
