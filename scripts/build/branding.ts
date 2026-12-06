// Rebrand display text at the locale boundary, never identifiers or storage keys.
// The inherited translation catalog remains available for upstream provenance.
export function brandMessage(key: string, message: string): string {
	if (key === "manifest.name" || key === "manifest_name") return "roam - Roblox customization";
	if (key === "manifest.description" || key === "manifest_description") return "Customize Roblox with roam, an independent extension derived from RoSeal.";
	if (key === "onboardingModal.body.install" || key === "onboardingModal.body.update") {
		return "Welcome to roam. Customize your experience in roam settings: {image}<changelogLink>View source and changes</changelogLink>. This independent extension is derived from RoSeal and keeps its AGPL license.";
	}
	return message.replaceAll("RoSeal", "roam").replaceAll("roseal.live", "drain.baby/roam");
}
