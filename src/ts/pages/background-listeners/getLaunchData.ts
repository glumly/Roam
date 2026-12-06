import type { BackgroundMessageListener } from "src/types/dataTypes";
import type { RoSealLaunchData } from "src/ts/helpers/requests/services/roseal";

// Never reuse cached upstream kill switches in the independent distribution.
const launchData: RoSealLaunchData = {};
export const launchDataCall = import.meta.env.ENV === "background" ? Promise.resolve(launchData) : undefined;
export default {
	action: "getLaunchData",
	fn: () => launchData,
} satisfies BackgroundMessageListener<"getLaunchData">;
