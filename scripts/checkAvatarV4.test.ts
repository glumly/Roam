import { beforeEach, describe, expect, mock, test } from "bun:test";
import { avatarFromV4, avatarModelUpdate, colorsToV4, outfitUpdate, thumbnailUpdate } from "../src/ts/helpers/requests/services/avatarV4";
import { brandMessage } from "./build/branding";

describe("V4 adapters", () => {
	test("unwraps avatar model and preserves assets/meta and emotes", () => {
		const assets = [{ id: 42, assetType: { id: 8 }, meta: { order: 2 } }];
		const avatar = avatarFromV4({ avatarModel: { assets, playerAvatarType: 3,
			scales: { height: 1, width: 1, head: 1, depth: 1, proportion: 0, bodyType: 0 },
			bodyColors: { headColor: "#FFFFFF", torsoColor: "AABBCC", leftArmColor: "000000", rightArmColor: "000000", leftLegColor: "000000", rightLegColor: "000000" } },
			avatarConfigurations: { emotes: [{ assetId: 7, assetName: "wave", position: 1 }] } });
		expect(avatar.assets).toEqual(assets);
		expect(avatar.bodyColor3s.headColor3).toBe("FFFFFF");
		expect(avatar.playerAvatarType).toBe("R15");
		expect(avatar.emotes[0].assetId).toBe(7);
		expect(colorsToV4(avatar.bodyColor3s).torsoColor).toBe("AABBCC");
	});
	test("sends only the requested avatar field and matching mask", () => {
		expect(avatarModelUpdate("assets", [])).toEqual({ updateTypes: ["UpdateAssets"], avatarDefinition: { updateAvatarModel: { assets: [] } } });
		expect(() => avatarModelUpdate("background", {})).toThrow();
		expect(outfitUpdate({ name: "new name" })).toEqual({ updateTypes: ["UpdateName"], outfitDefinition: { updateOutfitModel: { name: "new name" } } });
	});
	test("thumbnail mask excludes other configuration fields", () => {
		const body = thumbnailUpdate([]);
		expect(body.updateTypes).toEqual(["UpdateThumbnailCustomizations"]);
		expect(Object.keys(body.avatarDefinition.updateAvatarConfig)).toEqual(["thumbnailCustomizationModels"]);
	});
	test("display branding leaves translation identifiers intact", () => {
		expect(brandMessage("manifest_name", "RoSeal")).toBe("roam - Roblox customization");
		expect(brandMessage("rosealSettings", "RoSeal Settings")).toBe("roam Settings");
	});
});

const calls: { url: string; method?: string; body?: { value: unknown } }[] = [];
let fail = false;
beforeEach(() => { fail = false; calls.length = 0; });
const closeup = { thumbnailType: 1, emoteAssetId: 10, camera: { distanceScale: 1, fieldOfViewDeg: 30, yRotDeg: 0 } };
mock.module("../src/ts/helpers/requests/main", () => ({ ROBLOX_PLACE_ID_HEADER_NAME: "roblox-place-id", httpClient: { httpRequest: async (request: typeof calls[number]) => {
	calls.push(request);
	return { body: request.method === "PATCH" ? { success: !fail, validation: {} } : { avatarConfigurations: { thumbnailCustomizations: [closeup] } } };
} } }));
mock.module("../src/ts/utils/baseUrls", () => ({ getRobloxUrl: (service: string, path = "") => `https://${service}.roblox.com${path}` }));
mock.module("../src/ts/helpers/cache", () => ({ getOrSetCache: ({ fn }: { fn: () => unknown }) => fn() }));
const { setThumbnailCustomization, setScales } = await import("../src/ts/helpers/requests/services/avatar");
test("thumbnail save preserves the other thumbnail type in the V4 collection", async () => {
	calls.length = 0;
	const fullbody = { ...closeup, thumbnailType: 2, emoteAssetId: 20 };
	await setThumbnailCustomization(fullbody);
	expect(calls[0].url).toContain("/v4/avatar?");
	expect(calls[1].body?.value).toEqual(thumbnailUpdate([closeup, fullbody]));
	expect(calls[1].url).toBe("https://avatar.roblox.com/v4/avatar");
});
test("HTTP success with rejected validation does not report a saved avatar", async () => {
	fail = true;
	await expect(setScales({ height: 1, width: 1, head: 1, depth: 1, proportion: 0, bodyType: 0 })).rejects.toThrow("Roblox rejected");
});
