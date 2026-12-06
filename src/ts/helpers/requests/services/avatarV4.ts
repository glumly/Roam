import type { AvatarColors3s, AvatarBodyColorsRender, AvatarScales, AvatarAssetDefinitionWithTypes, AvatarEmote, ThumbnailCustomization, UserAvatar, PartialOutfitRequest, OutfitRequest } from "./avatar";

// Creator Hub V4 schema and Roblox's published avatar client (2026-12-05).
export type AvatarDefinitionV4 = {
	avatarModel: { scales: AvatarScales; playerAvatarType: string | number; bodyColors: AvatarBodyColorsRender; assets: AvatarAssetDefinitionWithTypes[] };
	avatarConfigurations?: { emotes?: AvatarEmote[]; thumbnailCustomizations?: ThumbnailCustomization[] } | null;
};
export function colorsFromV4(colors: AvatarBodyColorsRender): AvatarColors3s {
	return Object.fromEntries(Object.entries(colors).map(([key, value]) => [key.replace("Color", "Color3"), value.replace(/^#/, "")])) as AvatarColors3s;
}
export function colorsToV4(colors: AvatarColors3s) {
	return Object.fromEntries(Object.entries(colors).map(([key, value]) => [key.replace("Color3", "Color"), value.replace(/^#/, "")])) as AvatarBodyColorsRender;
}
export function avatarFromV4(data: AvatarDefinitionV4): UserAvatar {
	const model = data.avatarModel;
	if (!model?.assets || !model.bodyColors || !model.scales) throw new Error("Incomplete V4 avatar response");
	return { ...model, playerAvatarType: model.playerAvatarType === "R6" || model.playerAvatarType === 1 ? "R6" : "R15",
		bodyColor3s: colorsFromV4(model.bodyColors), emotes: data.avatarConfigurations?.emotes ?? [], defaultShirtApplied: false, defaultPantsApplied: false };
}
export function avatarModelUpdate(field: string, value: unknown) {
	const mask: Record<string, string> = { assets: "UpdateAssets", scales: "UpdateScales", bodyColors: "UpdateBodyColors", playerAvatarType: "UpdateAvatarType" };
	if (!mask[field]) throw new Error("Unsupported avatar update field");
	return { updateTypes: [mask[field]], avatarDefinition: { updateAvatarModel: { [field]: value } } };
}
export function thumbnailUpdate(items: ThumbnailCustomization[]) {
	return { updateTypes: ["UpdateThumbnailCustomizations"], avatarDefinition: { updateAvatarConfig: { thumbnailCustomizationModels: items } } };
}
export function outfitUpdate(request: PartialOutfitRequest, create = false) {
	const { bodyColor3s, ...model } = request;
	const fields: Record<string, string> = { name: "UpdateName", assets: "UpdateAssets", scale: "UpdateScales", playerAvatarType: "UpdateAvatarType" };
	const supportedModel = Object.fromEntries(Object.entries(model).filter(([key, value]) => key in fields && value !== undefined));
	const updateTypes = Object.keys(supportedModel).map((key) => fields[key]);
	if (bodyColor3s) updateTypes.push("UpdateBodyColors");
	return { ...(!create && { updateTypes }), outfitDefinition: { updateOutfitModel: { ...supportedModel, ...(bodyColor3s && { bodyColors: colorsToV4(bodyColor3s) }) } } };
}
export function outfitFromV4(data: { outfitModel: Omit<OutfitRequest, "bodyColor3s"> & { bodyColors: AvatarBodyColorsRender }; moderationStatus: string; bundleId?: number }): OutfitRequest {
	return { ...data.outfitModel, bodyColor3s: colorsFromV4(data.outfitModel.bodyColors), moderationStatus: data.moderationStatus, bundleId: data.bundleId };
}
