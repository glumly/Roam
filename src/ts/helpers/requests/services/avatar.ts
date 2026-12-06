import { getRobloxUrl } from "src/ts/utils/baseUrls";
import { getOrSetCache } from "../../cache";
import { httpClient, ROBLOX_PLACE_ID_HEADER_NAME } from "../main";
import { type AvatarDefinitionV4, avatarFromV4, avatarModelUpdate, colorsToV4, outfitFromV4, outfitUpdate, thumbnailUpdate } from "./avatarV4";

async function readAvatarV4(path = "/v4/avatar") {
	return (await httpClient.httpRequest<AvatarDefinitionV4>({
		url: getRobloxUrl("avatar", `${path}?${[0, 1, 2, 3, 4, 5, 6].map((value) => `selectionTypes=${value}`).join("&")}`),
		credentials: { type: "cookies", value: true },
	})).body;
}

async function patchAvatarV4(value: unknown) {
	const result = (await httpClient.httpRequest<{ success: boolean; validation?: { invalidAssets?: AvatarAssetDefinition[] }; invalidAssets?: AvatarAssetDefinition[] }>({
		method: "PATCH", url: getRobloxUrl("avatar", "/v4/avatar"),
		body: { type: "json", value }, credentials: { type: "cookies", value: true },
		retries: import.meta.env.ENV === "background" ? 0 : undefined,
	})).body;
	if (!result.success) throw new Error("Roblox rejected the avatar update");
	return result;
}

export type GetUserCurrentlyWearingRequest = {
	userId: number;
};

export type GetUserCurrentlyWearingResponse = {
	assetIds: number[];
};

export type AssetMetaCoords = {
	X: number;
	Y: number;
	Z: number;
};
export type AvatarAssetMeta = {
	order?: number;
	puffiness?: number;
	position?: AssetMetaCoords;
	rotation?: AssetMetaCoords;
	scale?: AssetMetaCoords;
	version?: number;
};

export type AvatarAssetDefinition = {
	id: number;
	meta?: AvatarAssetMeta;
	isSwappable?: boolean;
	headShape?: unknown;
};

export type AvatarAssetDefinitionWithTypes = AvatarAssetDefinition & {
	name?: string;
	assetType: {
		id: number;
		name?: string;
	};
	currentVersionId?: number;
	availabilityStatus?: string;
	expirationTime?: string;
	supportsHeadShapes?: string;
};

export type AvatarBodyColorsRender = {
	headColor: string;
	torsoColor: string;
	rightArmColor: string;
	leftArmColor: string;
	rightLegColor: string;
	leftLegColor: string;
};

export type AvatarBodyColorsLegacy = {
	headColorId: number;
	torsoColorId: number;
	rightArmColorId: number;
	leftArmColorId: number;
	rightLegColorId: number;
	leftLegColorId: number;
};

export type AvatarScales = {
	height: number;
	width: number;
	head: number;
	depth: number;
	proportion: number;
	bodyType: number;
};

export type AvatarType = "R6" | "R15";

export type AvatarColors3s = {
	headColor3: string;
	torsoColor3: string;
	rightArmColor3: string;
	leftArmColor3: string;
	rightLegColor3: string;
	leftLegColor3: string;
};

export type AvatarEmote = {
	assetId: number;
	assetName: string;
	position: number;
};

export type AvatarEmotePosition = {
	assetId: number;
	position: number;
};

export type UserAvatar = {
	scales: AvatarScales;
	playerAvatarType: AvatarType;
	bodyColor3s: AvatarColors3s;
	assets: AvatarAssetDefinitionWithTypes[];
	defaultShirtApplied: boolean;
	defaultPantsApplied: boolean;
	emotes: AvatarEmote[];
};

export type LegacyUserAvatar = MappedOmit<UserAvatar, "bodyColor3s"> & {
	bodyColors: AvatarBodyColorsLegacy;
};

export type Scalable = {
	min: number;
	max: number;
	increment: number;
};

export type AccessoryRefinementBoundsPosition = {
	xPosition: number;
	yPosition: number;
	zPosition: number;
};

export type AccessoryRefinementBoundsRotation = {
	xRotation: number;
	yRotation: number;
	zRotation: number;
};

export type AccessoryRefinementBoundsScale = {
	xScale: number;
	yScale: number;
	zScale: number;
};

export type AccessoryRefinementBounds = {
	position: AccessoryRefinementBoundsPosition;
	rotation: AccessoryRefinementBoundsRotation;
	scale: AccessoryRefinementBoundsScale;
};

export type ScalesScalable = {
	height: Scalable;
	width: Scalable;
	head: Scalable;
	depth: Scalable;
	proportion: Scalable;
	bodyType: Scalable;
};

export type WearableAssetType = {
	maxNumber: number;
	id: number;
	name: string;
};

export type ColorPalette = {
	brickColorId: number;
	hexColor: string;
	name: string;
};

export type DefaultClothingAssets = {
	defaultShirtAssetIds: number[];
	defaultPantAssetIds: number[];
};

export type AvatarRestrictions = {
	playerAvatarTypes: AvatarType[];
	scales: ScalesScalable;
	wearableAssetTypes: WearableAssetType[];
	bodyColorsPalette: ColorPalette[];
	basicBodyColorsPalette: ColorPalette[];
	minimumDeltaEBodyColorDifference: number;
	proportionsAndBodyTypeEnabledForUser: boolean;
	defaultClothingAssetLists: DefaultClothingAssets;
	bundlesEnabledForUser: boolean;
	emotesEnabledForUser: boolean;
	accessoryRefinementTypes?: number[];
	accessoryRefinementLowerBounds?: Record<string, AccessoryRefinementBounds>;
	accessoryRefinementUpperBounds?: Record<string, AccessoryRefinementBounds>;
};

export type OutfitType = "Avatar" | "DynamicHead" | "Shoes";

export type OutfitInventoryType = "Avatar" | "Animations" | "DynamicHead" | "Body" | "Shoes";

export type OutfitRequest = {
	id: number;
	name: string;
	bodyColor3s: AvatarColors3s;
	assets: AvatarAssetDefinitionWithTypes[];
	scale: AvatarScales;
	playerAvatarType: AvatarType;
	outfitType: OutfitType;
	isEditable: boolean;
	universeId: number;
	moderationStatus: string;
	bundleId?: number;
	inventoryType: OutfitInventoryType;
};

export type PartialOutfitRequest = Partial<
	MappedOmit<
		OutfitRequest,
		"id" | "outfitType" | "isEditable" | "universeId" | "moderationStatus" | "inventoryType"
	>
>;

export type UpdateOutfitRequest = PartialOutfitRequest & {
	outfitId: number;
};

export type GetOutfitByIdRequest = {
	outfitId: number;
};

export type SetWearingAssetsRequest = {
	assets: AvatarAssetDefinition[];
};

export type SetAvatarTypeRequest = {
	playerAvatarType: string;
};

export type SetWearingAssetsResponse = {
	invalidAssets: AvatarAssetDefinition[];
	invalidAssetIds: number[];
	success: boolean;
};

export type ThumbnailCustomizationCamera = {
	fieldOfViewDeg: number;
	yRotDeg: number;
	distanceScale: number;
};

export type ThumbnailCustomization = {
	thumbnailType: number;
	emoteAssetId: number;
	camera: ThumbnailCustomizationCamera;
};

export type GetAvatarThumbnailCustomizationsResponse = {
	avatarThumbnailCustomizations: ThumbnailCustomization[];
};

export type ListedUserAvatarOutfit = {
	id: number;
	name: string;
	isEditable: boolean;
	outfitType: string;
};

export type ListUserAvatarOutfitsRequest = {
	userId: number;
	paginationToken?: string;
	outfitType?: string;
	page?: number;
	itemsPerPage?: number;
	isEditable?: boolean;
};

export type ListUserAvatarOutfitsResponse = {
	data: ListedUserAvatarOutfit[];
	paginationToken?: string;
};

export type GetUserAvatarRequest = {
	userId: number;
	checkAssetAvailability?: boolean;
};

export type ListUserAvatarItemsSortOption = "recentAdded" | "recentEquipped";

export type ListUserAvatarItemsRequest = {
	sortOption: ListUserAvatarItemsSortOption;
	pageLimit: number;
	pageToken?: string;
};

export type ListedUserAvatarItemCategory = {
	itemType: number;
	itemSubType: number;
};

export type ListedUserAvatarItemAvailability = "Available";

export type ListedUserAvatarItemOutfitDetail = {
	playerAvatarType: AvatarType;
	bodyColor3s: AvatarColors3s;
	scales: AvatarScales;
	assets: AvatarAssetDefinition[];
};

export type ListedUserAvatarItem = {
	itemId: number;
	itemName: string;
	itemCategory?: ListedUserAvatarItemCategory;
	availabilityStatus: ListedUserAvatarItemAvailability;
	lastEquipTime?: string | null;
	acquisitionTime?: string;
	outfitDetail?: ListedUserAvatarItemOutfitDetail;
};

export type ListUserAvatarItemsResponse = {
	avatarInventoryItems: ListedUserAvatarItem[];
	nextPageToken: string | null;
};

export type GetUserCurrentlyWearingOutfitsResponse = {
	outfitDetails: ListedUserAvatarOutfit[];
};

export type GetAvatarMetadataResponse = {
	enableDefaultClothingMessage: boolean;
	isAvatarScaleEmbeddedInTab: boolean;
	isBodyTypeScaleOutOfTab: boolean;
	scaleHeightIncrement: number;
	scaleWidthIncrement: number;
	scaleHeadIncrement: number;
	scaleProportionIncrement: number;
	scaleBodyTypeIncrement: number;
	supportProportionAndBodyType: boolean;
	showDefaultClothingMessageOnPageLoad: boolean;
	areThreeDeeThumbsEnabled: boolean;
	isAvatarWearingApiCallsLockingOnFrontendEnabled: boolean;
	isOutfitHandlingOnFrontendEnabled: boolean;
	isJustinUiChangesEnabled: boolean;
	isCategoryReorgEnabled: boolean;
	lCEnabledInEditorAndCatalog: boolean;
	isLCCompletelyEnabled: boolean;
};

export type FetchUserPlaceAvatarRequest = {
	userId: number;
	placeId?: number;
};

export type ResolvedUserPlaceAvatarAsset = {
	assetId: number;
	assetTypeId: number;
};

export type AvatarAnimationType =
	| "climb"
	| "walk"
	| "run"
	| "swim"
	| "idle"
	| "fall"
	| "death"
	| "mood"
	| "jump";

export type ResolvedUserPlaceAvatar = {
	resolvedAvatarType: AvatarType;
	equippedGearVersionIds: number[];
	backpackGearVersionIds: number[];
	assetAndAssetTypeIds: ResolvedUserPlaceAvatarAsset[];
	animationAssetIds: Record<AvatarAnimationType, number | null>;
	bodyColor3s: AvatarColors3s;
	scales: AvatarScales;
	emotes: AvatarEmote[];
};

export type GetPlaceAvatarSupportRequest = {
	placeId: number;
};

export enum PlaceAvatarType {
	Unknown = 0,
	R6 = 1,
	R15 = 2,
	PlayerChoice = 3,
}

export enum PlaceAvatarSupportType {
	NoSupport = 0,
	UnknownSupport = 1,
	FullSupport = 2,
}

export type GetPlaceAvatarSupportResponse = {
	experienceAvatarSupportType: PlaceAvatarSupportType;
	experienceAvatarType: PlaceAvatarType;
};

export async function getAvatarRules(): Promise<AvatarRestrictions> {
	return getOrSetCache({
		key: ["avatar", "rules"],
		fn: () =>
			httpClient
				.httpRequest<AvatarRestrictions>({
					url: getRobloxUrl("avatar", "/v1/avatar-rules"),
					credentials: {
						type: "cookies",
						value: true,
					},
				})
				.then((res) => res.body),
	});
}

export async function getAuthenticatedUserAvatar() {
	return avatarFromV4(await readAvatarV4());
}

export async function getUserAvatar({ userId }: GetUserAvatarRequest) {
	return avatarFromV4(await readAvatarV4(`/v4/avatar/users/${userId}`));
}


export async function getUserCurrentlyWearing({ userId }: GetUserCurrentlyWearingRequest) {
	return { assetIds: (await getUserAvatar({ userId })).assets.map((asset) => asset.id) };
}

export async function setBodyColors(request: AvatarColors3s) {
	await patchAvatarV4(avatarModelUpdate("bodyColors", colorsToV4(request)));
}

export async function updateOutfit({ outfitId, ...request }: UpdateOutfitRequest) {
	const result = (await httpClient.httpRequest<{ success: boolean }>({
		method: "PATCH", url: getRobloxUrl("avatar", `/v4/outfits/${outfitId}`),
		body: { type: "json", value: outfitUpdate(request) }, credentials: { type: "cookies", value: true },
	})).body;
	if (!result.success) throw new Error("Roblox rejected the outfit update");
}

export async function createOutfit(request: PartialOutfitRequest) {
	const result = (await httpClient.httpRequest<{ success: boolean }>({
		method: "POST", url: getRobloxUrl("avatar", "/v4/outfits/create"),
		body: { type: "json", value: outfitUpdate(request, true) }, credentials: { type: "cookies", value: true },
	})).body;
	if (!result.success) throw new Error("Roblox rejected the outfit creation");
}

export async function getOutfitById({ outfitId }: GetOutfitByIdRequest) {
	const result = (await httpClient.httpRequest<Parameters<typeof outfitFromV4>[0]>({
		url: getRobloxUrl("avatar", `/v4/outfits/${outfitId}/details`), credentials: { type: "cookies", value: true },
	})).body;
	return outfitFromV4(result);
}

export async function deleteOutfit({ outfitId }: GetOutfitByIdRequest) {
	await httpClient.httpRequest({
		method: "POST",
		url: `${getRobloxUrl("avatar")}/v1/outfits/${outfitId}/delete`,
		credentials: {
			type: "cookies",
			value: true,
		},
		expect: { type: "none" },
	});
}

export async function setWearingAssets({ assets }: SetWearingAssetsRequest): Promise<SetWearingAssetsResponse> {
	const result = await patchAvatarV4(avatarModelUpdate("assets", assets));
	const invalidAssets = result.validation?.invalidAssets ?? result.invalidAssets ?? [];
	return { success: result.success, invalidAssets, invalidAssetIds: invalidAssets.map((item) => item.id) };
}

export async function setAvatarType({ playerAvatarType }: SetAvatarTypeRequest) {
	await patchAvatarV4(avatarModelUpdate("playerAvatarType", playerAvatarType));
}

export async function setScales(request: AvatarScales) {
	await patchAvatarV4(avatarModelUpdate("scales", request));
}

export async function setThumbnailCustomization(request: ThumbnailCustomization) {
	// Preserve the other thumbnail type; V4 updates a collection, not a single item.
	const current = await getAvatarThumbnailCustomizations();
	await patchAvatarV4(thumbnailUpdate([
		...current.avatarThumbnailCustomizations.filter((item) => item.thumbnailType !== request.thumbnailType), request,
	]));
}

export async function getAvatarThumbnailCustomizations(): Promise<GetAvatarThumbnailCustomizationsResponse> {
	const data = await readAvatarV4();
	return { avatarThumbnailCustomizations: data.avatarConfigurations?.thumbnailCustomizations ?? [] };
}

export async function listUserAvatarOutfits({ userId, ...request }: ListUserAvatarOutfitsRequest) {
	return (
		await httpClient.httpRequest<ListUserAvatarOutfitsResponse>({
			url: `${getRobloxUrl("avatar")}/v2/avatar/users/${userId}/outfits`,
			search: request,
			credentials: {
				type: "cookies",
				value: true,
			},
		})
	).body;
}

export async function listUserAvatarItems(request: ListUserAvatarItemsRequest) {
	return (
		await httpClient.httpRequest<ListUserAvatarItemsResponse>({
			url: getRobloxUrl("avatar", "/v1/avatar-inventory"),
			search: request,
			credentials: {
				type: "cookies",
				value: true,
			},
		})
	).body;
}

export async function getUserCurrentlyWearingOutfits({ userId }: GetUserCurrentlyWearingRequest) {
	return (
		await httpClient.httpRequest<GetUserCurrentlyWearingOutfitsResponse>({
			url: `${getRobloxUrl("avatar")}/v1/users/${userId}/currently-wearing-outfits`,
			credentials: {
				type: "cookies",
				value: true,
			},
		})
	).body;
}

export async function redrawUserThumbnail() {
	await httpClient.httpRequest({
		method: "POST",
		url: getRobloxUrl("avatar", "/v1/avatar/redraw-thumbnail"),
		credentials: {
			type: "cookies",
			value: true,
		},
		expect: { type: "none" },
	});
}


export async function fetchUserPlaceAvatar(request: FetchUserPlaceAvatarRequest) {
	return (
		await httpClient.httpRequest<ResolvedUserPlaceAvatar>({
			url: getRobloxUrl("avatar", "/v2/avatar/avatar-fetch"),
			search: request,
			credentials: {
				type: "cookies",
				value: true,
			},
		})
	).body;
}

export async function getPlaceAvatarSupport({ placeId }: GetPlaceAvatarSupportRequest) {
	return (
		await httpClient.httpRequest<GetPlaceAvatarSupportResponse>({
			url: getRobloxUrl("avatar", "/v2/avatar/experience/get-experience-avatar-support"),
			credentials: {
				type: "cookies",
				value: true,
			},
			headers: {
				[ROBLOX_PLACE_ID_HEADER_NAME]: placeId,
			},
			bypassCORS: true,
		})
	).body;
}
