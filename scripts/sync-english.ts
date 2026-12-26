import { expectedKeys, type Messages, sortMessages } from "../src/messages.ts";
import { PROJECTS } from "../src/projects.ts";
import { readMessages, translatedLanguages, writeMessages } from "./files.ts";

for (const { id, source } of PROJECTS) {
	if (!source) continue;
	const response = await fetch(source);
	if (!response.ok) throw new Error(`${source} returned ${response.status}`);
	const english = (await response.json()) as Messages;
	if (!Object.keys(english).length) throw new Error(`${source} has no texts`);
	writeMessages(id, "en", english);

	for (const language of translatedLanguages(id)) {
		const messages = readMessages(id, language);
		writeMessages(id, language, sortMessages(messages, expectedKeys(english, language), false));
	}
}
