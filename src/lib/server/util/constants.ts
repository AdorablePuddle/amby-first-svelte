export enum StatusCode {
	// 1XX
	
	
	// 2XX
	OK = 200,
	CREATED = 201,

	// 3XX


	// 4XX 
	BAD_REQUEST = 400,
	UNAUTHORIZED = 401,
	PAYMENT_REQUIRED = 402,
	FORBIDDEN = 403,
	NOT_FOUND = 404,
	IM_A_TEAPOT = 418,				// Traditional at this point lmao
	TOO_MANY_REQUESTS = 429,

	// 5XX (Use with caution)
	INTERNAL_SERVER_ERROR = 500,	// Normally, this should not be easily accessible to user, except in very specific case. Internal Server Error page is the only page that detail support contacts.
	NOT_IMPLEMENTED = 501,
	UNREACHABLE_ORIGIN = 523,

	// Unofficial
	SYSTEM_COMPROMISED = 545,		// Use when server cannot respond to request because the system has been compromised.
	WITCH_DETECTED = 550,			// Use when server discover that a witch exists within itself, and is refusing connection due to lockdown.
	ANOMALY_DETECTED = 555,			// Use when server discover an anomaly exists within itself, and is refusing connection due to lockdown.
};