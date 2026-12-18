import { ApiResponse, respondError } from "#lib/server/util/responses.ts";
import type { RequestHandler } from "@sveltejs/kit";

const failureChance : number = 0.3;
const sleep = (ms : number) => new Promise(resolve => setTimeout(resolve, ms));
const getRandomBetween = (min : number, max : number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const GET : RequestHandler = async ({ url }) => {
	await sleep(getRandomBetween(500, 3000));
	if (Math.random() < failureChance) {
		return respondError(418, {
			message: ":3"
		});
	}

	const faceCount = Number(url.searchParams.get("faces") ?? 6);

	if (isNaN(faceCount)) return ApiResponse.error({
		message : "Face count must be a number."
	});

	const dice = Math.floor(Math.random() * faceCount) + 1;

	return ApiResponse.ok({
		data : {
			value : dice,
		}
	});
}