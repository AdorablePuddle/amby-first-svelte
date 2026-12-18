import { StatusCode } from "./constants";

type ResponseData<T> = {
	data?: T;
	headers?: HeadersInit;
};

type ErrorData = {
	message?: string;
	details?: string;
	headers?: HeadersInit;
};

export const respond = <T>(status : StatusCode, { data, headers } : ResponseData<T> = {}) => 
	Response.json(
		{
			success: status < 400,
			data
		}, 
		{
			status: status,
			headers: headers
		}
	);

export const respondError = (status : StatusCode, { message, details, headers } : ErrorData = {}) =>
	Response.json(
		{
			success: false,
			error: {
				code: StatusCode[status],
				message: message,
				details: details
			}
		},
		{
			status: status,
			headers: headers
		}
	);

export const ApiResponse = {
	ok: <T>(opts? : ResponseData<T>) => respond(StatusCode.OK, opts),
	created: <T>(opts? : ResponseData<T>) => respond(StatusCode.CREATED, opts),

	error: (opts? : ErrorData) => respondError(StatusCode.BAD_REQUEST, opts),
	notFound: (opts? : ErrorData) => respondError(StatusCode.NOT_FOUND, opts),

	internalError: (opts? : ErrorData) => respondError(StatusCode.INTERNAL_SERVER_ERROR, opts),
};