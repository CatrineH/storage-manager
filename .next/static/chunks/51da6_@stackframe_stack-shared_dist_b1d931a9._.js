(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/errors.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StackAssertionError",
    ()=>StackAssertionError,
    "StatusError",
    ()=>StatusError,
    "captureError",
    ()=>captureError,
    "registerErrorSink",
    ()=>registerErrorSink,
    "throwErr",
    ()=>throwErr,
    "throwStackErr",
    ()=>throwStackErr
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
;
function throwErr() {
    for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
        args[_key] = arguments[_key];
    }
    if (typeof args[0] === "string") {
        throw new StackAssertionError(args[0]);
    } else if (args[0] instanceof Error) {
        throw args[0];
    } else {
        // @ts-expect-error
        throw new StatusError(...args);
    }
}
class StackAssertionError extends Error {
    constructor(message, extraData, options){
        const disclaimer = "\n\nThis is likely an error in Stack. Please report it.";
        super("".concat(message).concat(message.endsWith(disclaimer) ? "" : disclaimer), options), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "extraData", void 0);
        this.extraData = extraData;
    }
}
StackAssertionError.prototype.name = "StackAssertionError";
function throwStackErr(message, extraData) {
    throw new StackAssertionError(message, extraData);
}
const errorSinks = new Set();
function registerErrorSink(sink) {
    if (errorSinks.has(sink)) {
        return;
    }
    errorSinks.add(sink);
}
registerErrorSink(function(location) {
    for(var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        args[_key - 1] = arguments[_key];
    }
    console.error("Error in ".concat(location, ":"), ...args);
});
function captureError(location, error) {
    for (const sink of errorSinks){
        sink(location, error);
    }
}
class StatusError extends Error {
    isClientError() {
        return this.statusCode >= 400 && this.statusCode < 500;
    }
    isServerError() {
        return !this.isClientError();
    }
    getStatusCode() {
        return this.statusCode;
    }
    getBody() {
        return new TextEncoder().encode(this.message);
    }
    getHeaders() {
        return {
            "Content-Type": [
                "text/plain; charset=utf-8"
            ]
        };
    }
    toHttpJson() {
        return {
            statusCode: this.statusCode,
            body: this.message,
            headers: this.getHeaders()
        };
    }
    constructor(status, message){
        if (typeof status === "object") {
            message !== null && message !== void 0 ? message : message = status.message;
            status = status.statusCode;
        }
        message !== null && message !== void 0 ? message : message = "Server Error";
        super(message), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "name", "StatusError"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "statusCode", void 0);
        this.statusCode = status;
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "BadRequest", {
    statusCode: 400,
    message: "Bad Request"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "Unauthorized", {
    statusCode: 401,
    message: "Unauthorized"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "PaymentRequired", {
    statusCode: 402,
    message: "Payment Required"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "Forbidden", {
    statusCode: 403,
    message: "Forbidden"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "NotFound", {
    statusCode: 404,
    message: "Not Found"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "MethodNotAllowed", {
    statusCode: 405,
    message: "Method Not Allowed"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "NotAcceptable", {
    statusCode: 406,
    message: "Not Acceptable"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "ProxyAuthenticationRequired", {
    statusCode: 407,
    message: "Proxy Authentication Required"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "RequestTimeout", {
    statusCode: 408,
    message: "Request Timeout"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "Conflict", {
    statusCode: 409,
    message: "Conflict"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "Gone", {
    statusCode: 410,
    message: "Gone"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "LengthRequired", {
    statusCode: 411,
    message: "Length Required"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "PreconditionFailed", {
    statusCode: 412,
    message: "Precondition Failed"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "PayloadTooLarge", {
    statusCode: 413,
    message: "Payload Too Large"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "URITooLong", {
    statusCode: 414,
    message: "URI Too Long"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "UnsupportedMediaType", {
    statusCode: 415,
    message: "Unsupported Media Type"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "RangeNotSatisfiable", {
    statusCode: 416,
    message: "Range Not Satisfiable"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "ExpectationFailed", {
    statusCode: 417,
    message: "Expectation Failed"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "ImATeapot", {
    statusCode: 418,
    message: "I'm a teapot"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "MisdirectedRequest", {
    statusCode: 421,
    message: "Misdirected Request"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "UnprocessableEntity", {
    statusCode: 422,
    message: "Unprocessable Entity"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "Locked", {
    statusCode: 423,
    message: "Locked"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "FailedDependency", {
    statusCode: 424,
    message: "Failed Dependency"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "TooEarly", {
    statusCode: 425,
    message: "Too Early"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "UpgradeRequired", {
    statusCode: 426,
    message: "Upgrade Required"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "PreconditionRequired", {
    statusCode: 428,
    message: "Precondition Required"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "TooManyRequests", {
    statusCode: 429,
    message: "Too Many Requests"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "RequestHeaderFieldsTooLarge", {
    statusCode: 431,
    message: "Request Header Fields Too Large"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "UnavailableForLegalReasons", {
    statusCode: 451,
    message: "Unavailable For Legal Reasons"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "InternalServerError", {
    statusCode: 500,
    message: "Internal Server Error"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "NotImplemented", {
    statusCode: 501,
    message: "Not Implemented"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "BadGateway", {
    statusCode: 502,
    message: "Bad Gateway"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "ServiceUnavailable", {
    statusCode: 503,
    message: "Service Unavailable"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "GatewayTimeout", {
    statusCode: 504,
    message: "Gateway Timeout"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "HTTPVersionNotSupported", {
    statusCode: 505,
    message: "HTTP Version Not Supported"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "VariantAlsoNegotiates", {
    statusCode: 506,
    message: "Variant Also Negotiates"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "InsufficientStorage", {
    statusCode: 507,
    message: "Insufficient Storage"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "LoopDetected", {
    statusCode: 508,
    message: "Loop Detected"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "NotExtended", {
    statusCode: 510,
    message: "Not Extended"
});
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(StatusError, "NetworkAuthenticationRequired", {
    statusCode: 511,
    message: "Network Authentication Required"
});
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/uuids.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateUuid",
    ()=>generateUuid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/node_modules/uuid/dist/esm-browser/v4.js [app-client] (ecmascript) <export default as v4>");
;
function generateUuid() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])();
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/promises.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createPromise",
    ()=>createPromise,
    "neverResolve",
    ()=>neverResolve,
    "pending",
    ()=>pending,
    "rateLimited",
    ()=>rateLimited,
    "rejected",
    ()=>rejected,
    "resolved",
    ()=>resolved,
    "runAsynchronously",
    ()=>runAsynchronously,
    "throttled",
    ()=>throttled,
    "timeout",
    ()=>timeout,
    "timeoutThrow",
    ()=>timeoutThrow,
    "wait",
    ()=>wait,
    "waitUntil",
    ()=>waitUntil
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/results.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$uuids$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/uuids.js [app-client] (ecmascript)");
;
;
;
;
function createPromise(callback) {
    let status = "pending";
    let valueOrReason = undefined;
    let resolve = null;
    let reject = null;
    const promise = new Promise((res, rej)=>{
        resolve = (value)=>{
            if (status !== "pending") return;
            status = "fulfilled";
            valueOrReason = value;
            res(value);
        };
        reject = (reason)=>{
            if (status !== "pending") return;
            status = "rejected";
            valueOrReason = reason;
            rej(reason);
        };
    });
    callback(resolve, reject);
    return Object.assign(promise, {
        status: status,
        ...status === "fulfilled" ? {
            value: valueOrReason
        } : {},
        ...status === "rejected" ? {
            reason: valueOrReason
        } : {}
    });
}
function resolved(value) {
    return Object.assign(Promise.resolve(value), {
        status: "fulfilled",
        value
    });
}
function rejected(reason) {
    return Object.assign(Promise.reject(reason), {
        status: "rejected",
        reason: reason
    });
}
function neverResolve() {
    return pending(new Promise(()=>{}));
}
function pending(promise) {
    let options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const res = promise.then((value)=>{
        res.status = "fulfilled";
        res.value = value;
        return value;
    }, (actualReason)=>{
        res.status = "rejected";
        res.reason = actualReason;
        throw actualReason;
    });
    res.status = "pending";
    return res;
}
async function wait(ms) {
    return await new Promise((resolve)=>setTimeout(resolve, ms));
}
async function waitUntil(date) {
    return await wait(date.getTime() - Date.now());
}
class ErrorDuringRunAsynchronously extends Error {
    constructor(){
        super("The error above originated in a runAsynchronously() call. Here is the stacktrace associated with it.");
        this.name = "ErrorDuringRunAsynchronously";
    }
}
function runAsynchronously(promiseOrFunc) {
    let options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (typeof promiseOrFunc === "function") {
        promiseOrFunc = promiseOrFunc();
    }
    const duringError = new ErrorDuringRunAsynchronously();
    promiseOrFunc === null || promiseOrFunc === void 0 ? void 0 : promiseOrFunc.catch((error)=>{
        const newError = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackAssertionError"]("Uncaught error in asynchronous function: " + error.toString(), {
            duringError
        }, {
            cause: error
        });
        if (!options.ignoreErrors) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["captureError"])("runAsynchronously", newError);
        }
    });
}
class TimeoutError extends Error {
    constructor(ms){
        super("Timeout after ".concat(ms, "ms")), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "ms", void 0);
        this.ms = ms;
        this.name = "TimeoutError";
    }
}
async function timeout(promise, ms) {
    return await Promise.race([
        promise.then((value)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(value)),
        wait(ms).then(()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(new TimeoutError(ms)))
    ]);
}
async function timeoutThrow(promise, ms) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].orThrow(await timeout(promise, ms));
}
function rateLimited(func, options) {
    let waitUntil = performance.now();
    let queue = [];
    let addedToQueueCallbacks = new Map;
    const next = async ()=>{
        while(true){
            if (waitUntil > performance.now()) {
                await wait(Math.max(1, waitUntil - performance.now() + 1));
            } else if (queue.length === 0) {
                const uuid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$uuids$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateUuid"])();
                await new Promise((resolve)=>{
                    addedToQueueCallbacks.set(uuid, resolve);
                });
                addedToQueueCallbacks.delete(uuid);
            } else {
                break;
            }
        }
        const nextFuncs = options.batchCalls ? queue.splice(0, queue.length) : [
            queue.shift()
        ];
        const start = performance.now();
        const value = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].fromPromise(func());
        const end = performance.now();
        var _options_throttleMs, _options_gapMs;
        waitUntil = Math.max(waitUntil, start + ((_options_throttleMs = options.throttleMs) !== null && _options_throttleMs !== void 0 ? _options_throttleMs : 0), end + ((_options_gapMs = options.gapMs) !== null && _options_gapMs !== void 0 ? _options_gapMs : 0));
        for (const nextFunc of nextFuncs){
            value.status === "ok" ? nextFunc[0](value.data) : nextFunc[1](value.error);
        }
    };
    runAsynchronously(async ()=>{
        while(true){
            await next();
        }
    });
    return ()=>{
        return new Promise((resolve, reject)=>{
            var _options_debounceMs;
            waitUntil = Math.max(waitUntil, performance.now() + ((_options_debounceMs = options.debounceMs) !== null && _options_debounceMs !== void 0 ? _options_debounceMs : 0));
            queue.push([
                resolve,
                reject
            ]);
            addedToQueueCallbacks.forEach((cb)=>cb());
        });
    };
}
function throttled(func, delayMs) {
    let timeout = null;
    let nextAvailable = null;
    return async function() {
        for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
            args[_key] = arguments[_key];
        }
        while(nextAvailable !== null){
            await nextAvailable;
        }
        nextAvailable = new Promise((resolve)=>{
            timeout = setTimeout(()=>{
                nextAvailable = null;
                resolve(func(...args));
            }, delayMs);
        });
        return await nextAvailable;
    };
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/results.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AsyncResult",
    ()=>AsyncResult,
    "Result",
    ()=>Result
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/promises.js [app-client] (ecmascript)");
;
;
const Result = {
    fromThrowing,
    fromPromise: promiseToResult,
    ok (data) {
        return {
            status: "ok",
            data
        };
    },
    error (error) {
        return {
            status: "error",
            error
        };
    },
    map: mapResult,
    or: (result, fallback)=>{
        return result.status === "ok" ? result.data : fallback;
    },
    orThrow: (result)=>{
        if (result.status === "error") throw result.error;
        return result.data;
    },
    orThrowAsync: async (result)=>{
        return Result.orThrow(await result);
    },
    retry
};
const AsyncResult = {
    fromThrowing,
    fromPromise: promiseToResult,
    ok: Result.ok,
    error: Result.error,
    pending,
    map: mapResult,
    or: (result, fallback)=>{
        if (result.status === "pending") return fallback;
        return Result.or(result, fallback);
    },
    orThrow: (result)=>{
        if (result.status === "pending") throw new Error("Result still pending");
        return Result.orThrow(result);
    },
    retry
};
function pending(progress) {
    return {
        status: "pending",
        progress: progress
    };
}
async function promiseToResult(promise) {
    try {
        const value = await promise;
        return Result.ok(value);
    } catch (error) {
        return Result.error(error);
    }
}
function fromThrowing(fn) {
    try {
        return Result.ok(fn());
    } catch (error) {
        return Result.error(error);
    }
}
function mapResult(result, fn) {
    if (result.status === "error") return {
        status: "error",
        error: result.error
    };
    if (result.status === "pending") return {
        status: "pending",
        ..."progress" in result ? {
            progress: result.progress
        } : {}
    };
    return Result.ok(fn(result.data));
}
class RetryError extends Error {
    get retries() {
        return this.errors.length;
    }
    constructor(errors){
        super("Error after retrying ".concat(errors.length, " times."), {
            cause: errors[errors.length - 1]
        }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "errors", void 0);
        this.errors = errors;
        this.name = "RetryError";
    }
}
async function retry(fn, retries, param) {
    let { exponentialDelayBase = 2000 } = param;
    const errors = [];
    for(let i = 0; i < retries; i++){
        const res = await fn();
        if (res.status === "ok") {
            return Result.ok(res.data);
        } else {
            errors.push(res.error);
            if (i < retries - 1) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wait"])(Math.random() * exponentialDelayBase * 2 ** i);
            }
        }
    }
    return Result.error(new RetryError(errors));
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/stores.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AsyncStore",
    ()=>AsyncStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/results.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$uuids$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/uuids.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/promises.js [app-client] (ecmascript)");
;
;
;
;
class AsyncStore {
    isAvailable() {
        return this._isAvailable;
    }
    isRejected() {
        return this._isRejected;
    }
    get() {
        if (this.isRejected()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AsyncResult"].error(this._rejectionError);
        } else if (this.isAvailable()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AsyncResult"].ok(this._value);
        } else {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AsyncResult"].pending();
        }
    }
    getOrWait() {
        const uuid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$uuids$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateUuid"])();
        if (this.isRejected()) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rejected"])(this._rejectionError);
        } else if (this.isAvailable()) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolved"])(this._value);
        }
        const promise = new Promise((resolve, reject)=>{
            this.onceChange((value)=>{
                resolve(value);
            });
            this._waitingRejectFunctions.set(uuid, reject);
        });
        const withFinally = promise.finally(()=>{
            this._waitingRejectFunctions.delete(uuid);
        });
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pending"])(withFinally);
    }
    _setIfLatest(result, curCounter) {
        if (curCounter > this._lastSuccessfulUpdate) {
            switch(result.status){
                case "ok":
                    {
                        if (!this._isAvailable || this._isRejected || this._value !== result.data) {
                            const oldValue = this._value;
                            this._lastSuccessfulUpdate = curCounter;
                            this._isAvailable = true;
                            this._isRejected = false;
                            this._value = result.data;
                            this._rejectionError = undefined;
                            this._callbacks.forEach((callback)=>callback(result.data, oldValue));
                            return true;
                        }
                        return false;
                    }
                case "error":
                    {
                        this._lastSuccessfulUpdate = curCounter;
                        this._isAvailable = false;
                        this._isRejected = true;
                        this._value = undefined;
                        this._rejectionError = result.error;
                        this._waitingRejectFunctions.forEach((reject)=>reject(result.error));
                        return true;
                    }
            }
        }
        return false;
    }
    set(value) {
        this._setIfLatest(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(value), ++this._updateCounter);
    }
    update(updater) {
        const value = updater(this._value);
        this.set(value);
        return value;
    }
    async setAsync(promise) {
        const curCounter = ++this._updateCounter;
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].fromPromise(promise);
        return this._setIfLatest(result, curCounter);
    }
    setUnavailable() {
        this._lastSuccessfulUpdate = ++this._updateCounter;
        this._isAvailable = false;
        this._isRejected = false;
        this._value = undefined;
        this._rejectionError = undefined;
    }
    setRejected(error) {
        this._setIfLatest(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(error), ++this._updateCounter);
    }
    map(mapper) {
        const store = new AsyncStore();
        this.onChange((value)=>{
            store.set(mapper(value));
        });
        return store;
    }
    onChange(callback) {
        const uuid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$uuids$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateUuid"])();
        this._callbacks.set(uuid, callback);
        return {
            unsubscribe: ()=>{
                this._callbacks.delete(uuid);
            }
        };
    }
    onceChange(callback) {
        const { unsubscribe } = this.onChange(function() {
            for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
                args[_key] = arguments[_key];
            }
            unsubscribe();
            callback(...args);
        });
        return {
            unsubscribe
        };
    }
    constructor(...args){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_isAvailable", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_value", undefined);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_isRejected", false);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_rejectionError", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_waitingRejectFunctions", new Map());
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_callbacks", new Map());
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_updateCounter", 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_lastSuccessfulUpdate", -1);
        if (args.length === 0) {
            this._isAvailable = false;
        } else {
            this._isAvailable = true;
            this._value = args[0];
        }
    }
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/functions.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "identity",
    ()=>identity,
    "identityArgs",
    ()=>identityArgs
]);
function identity(t) {
    return t;
}
function identityArgs() {
    for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
        args[_key] = arguments[_key];
    }
    return args;
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/strings.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deindent",
    ()=>deindent,
    "getWhitespacePrefix",
    ()=>getWhitespacePrefix,
    "getWhitespaceSuffix",
    ()=>getWhitespaceSuffix,
    "templateIdentity",
    ()=>templateIdentity,
    "trimEmptyLinesEnd",
    ()=>trimEmptyLinesEnd,
    "trimEmptyLinesStart",
    ()=>trimEmptyLinesStart,
    "trimLines",
    ()=>trimLines,
    "typedCapitalize",
    ()=>typedCapitalize,
    "typedToLowercase",
    ()=>typedToLowercase,
    "typedToUppercase",
    ()=>typedToUppercase
]);
function typedToLowercase(s) {
    return s.toLowerCase();
}
function typedToUppercase(s) {
    return s.toUpperCase();
}
function typedCapitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
function getWhitespacePrefix(s) {
    return s.substring(0, s.length - s.trimStart().length);
}
function getWhitespaceSuffix(s) {
    return s.substring(s.trimEnd().length);
}
function trimEmptyLinesStart(s) {
    const lines = s.split("\n");
    const firstNonEmptyLineIndex = lines.findIndex((line)=>line.trim() !== "");
    return lines.slice(firstNonEmptyLineIndex).join("\n");
}
function trimEmptyLinesEnd(s) {
    const lines = s.split("\n");
    const lastNonEmptyLineIndex = lines.findLastIndex((line)=>line.trim() !== "");
    return lines.slice(0, lastNonEmptyLineIndex + 1).join("\n");
}
function trimLines(s) {
    return trimEmptyLinesEnd(trimEmptyLinesStart(s));
}
function templateIdentity(strings) {
    for(var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        values[_key - 1] = arguments[_key];
    }
    if (strings.length === 0) return "";
    if (values.length !== strings.length - 1) throw new Error("Invalid number of values; must be one less than strings");
    return strings.slice(1).reduce((result, string, i)=>{
        var _values_i;
        return "".concat(result).concat((_values_i = values[i]) !== null && _values_i !== void 0 ? _values_i : "n/a").concat(string);
    }, strings[0]);
}
function deindent(strings) {
    for(var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        values[_key - 1] = arguments[_key];
    }
    if (typeof strings === "string") return deindent([
        strings
    ]);
    if (strings.length === 0) return "";
    if (values.length !== strings.length - 1) throw new Error("Invalid number of values; must be one less than strings");
    const trimmedStrings = [
        ...strings
    ];
    trimmedStrings[0] = trimEmptyLinesStart(trimmedStrings[0]);
    trimmedStrings[trimmedStrings.length - 1] = trimEmptyLinesEnd(trimmedStrings[trimmedStrings.length - 1]);
    const indentation = trimmedStrings.join("${SOME_VALUE}").split("\n").filter((line)=>line.trim() !== "").map((line)=>getWhitespacePrefix(line).length).reduce((min, current)=>Math.min(min, current), Infinity);
    const deindentedStrings = trimmedStrings.map((string, stringIndex)=>{
        return string.split("\n").map((line, lineIndex)=>stringIndex !== 0 && lineIndex === 0 ? line : line.substring(indentation)).join("\n");
    });
    const indentedValues = values.map((value, i)=>{
        const firstLineIndentation = getWhitespacePrefix(deindentedStrings[i].split("\n").at(-1));
        return "".concat(value).replaceAll("\n", "\n".concat(firstLineIndentation));
    });
    return templateIdentity(deindentedStrings, ...indentedValues);
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/known-errors.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KnownError",
    ()=>KnownError,
    "KnownErrors",
    ()=>KnownErrors
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_tagged_template_literal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_tagged_template_literal.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$functions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/functions.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$strings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/strings.js [app-client] (ecmascript)");
;
;
function _templateObject() {
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_tagged_template_literal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])([
        "\n          Overload ",
        ": ",
        "\n        "
    ]);
    _templateObject = function() {
        return data;
    };
    return data;
}
function _templateObject1() {
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_tagged_template_literal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])([
        "\n      This endpoint has multiple overloads, but they all failed to process the request.\n\n        ",
        "\n    "
    ]);
    _templateObject1 = function() {
        return data;
    };
    return data;
}
;
;
;
class KnownError extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatusError"] {
    getBody() {
        return new TextEncoder().encode(JSON.stringify({
            code: this.errorCode,
            message: this.humanReadableMessage,
            details: this.details
        }, undefined, 2));
    }
    getHeaders() {
        return {
            "Content-Type": [
                "application/json; charset=utf-8"
            ],
            "X-Stack-Known-Error": [
                this.errorCode
            ]
        };
    }
    get errorCode() {
        var _this_constructor_errorCode;
        return (_this_constructor_errorCode = this.constructor.errorCode) !== null && _this_constructor_errorCode !== void 0 ? _this_constructor_errorCode : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["throwStackErr"])("Can't find error code for this KnownError. Is its constructor a KnownErrorConstructor? ".concat(this));
    }
    static constructorArgsFromJson(json) {
        return [
            400,
            json.message,
            json.details
        ];
    }
    static fromJson(json) {
        for (const [_, KnownErrorType] of Object.entries(KnownErrors)){
            if (json.code === KnownErrorType.prototype.errorCode) {
                return new KnownErrorType(// @ts-expect-error
                ...KnownErrorType.constructorArgsFromJson(json));
            }
        }
        throw new Error("Unknown KnownError code: ".concat(json.code));
    }
    constructor(statusCode, humanReadableMessage, details){
        super(statusCode, humanReadableMessage), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "statusCode", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "humanReadableMessage", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "details", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "name", "KnownError");
        this.statusCode = statusCode;
        this.humanReadableMessage = humanReadableMessage;
        this.details = details;
    }
}
const knownErrorConstructorErrorCodeSentinel = Symbol("knownErrorConstructorErrorCodeSentinel");
function createKnownErrorConstructor(SuperClass, errorCode, create, constructorArgsFromJson) {
    const createFn = create === "inherit" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$functions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["identityArgs"] : create;
    const constructorArgsFromJsonFn = constructorArgsFromJson === "inherit" ? SuperClass.constructorArgsFromJson : constructorArgsFromJson;
    // @ts-expect-error this is not a mixin, but TS detects it as one
    class KnownErrorImpl extends SuperClass {
        static constructorArgsFromJson(json) {
            return constructorArgsFromJsonFn(json);
        }
        constructor(...args){
            // @ts-expect-error
            super(...createFn(...args)), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "name", "KnownError<".concat(errorCode, ">"));
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(KnownErrorImpl, "errorCode", errorCode);
    ;
    // @ts-expect-error
    return KnownErrorImpl;
}
const UnsupportedError = createKnownErrorConstructor(KnownError, "UNSUPPORTED_ERROR", (originalErrorCode)=>[
        500,
        "An error occured that is not currently supported (possibly because it was added in a version of Stack that is newer than this client). The original unsupported error code was: ".concat(originalErrorCode),
        {
            originalErrorCode
        }
    ], (json)=>{
    var _json_details;
    var _json_details_originalErrorCode;
    return [
        (_json_details_originalErrorCode = (_json_details = json.details) === null || _json_details === void 0 ? void 0 : _json_details.originalErrorCode) !== null && _json_details_originalErrorCode !== void 0 ? _json_details_originalErrorCode : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["throwErr"])("originalErrorCode not found in UnsupportedError details")
    ];
});
const BodyParsingError = createKnownErrorConstructor(KnownError, "BODY_PARSING_ERROR", (message)=>[
        400,
        message
    ], (json)=>[
        json.message
    ]);
const SchemaError = createKnownErrorConstructor(KnownError, "SCHEMA_ERROR", (message)=>[
        400,
        message
    ], (json)=>[
        json.message
    ]);
const AllOverloadsFailed = createKnownErrorConstructor(KnownError, "ALL_OVERLOADS_FAILED", (overloadErrors)=>[
        400,
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$strings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deindent"])(_templateObject1(), overloadErrors.map((e, i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$strings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deindent"])(_templateObject(), i + 1, JSON.stringify(e, undefined, 2))).join("\n\n")),
        {
            overloadErrors
        }
    ], (json)=>{
    var _json_details;
    var _json_details_overloadErrors;
    return [
        (_json_details_overloadErrors = (_json_details = json.details) === null || _json_details === void 0 ? void 0 : _json_details.overloadErrors) !== null && _json_details_overloadErrors !== void 0 ? _json_details_overloadErrors : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["throwErr"])("overloadErrors not found in AllOverloadsFailed details")
    ];
});
const ProjectAuthenticationError = createKnownErrorConstructor(KnownError, "PROJECT_AUTHENTICATION_ERROR", "inherit", "inherit");
const InvalidProjectAuthentication = createKnownErrorConstructor(ProjectAuthenticationError, "INVALID_PROJECT_AUTHENTICATION", "inherit", "inherit");
const ProjectKeyWithoutRequestType = createKnownErrorConstructor(InvalidProjectAuthentication, "PROJECT_KEY_WITHOUT_REQUEST_TYPE", ()=>[
        400,
        "Either an API key or an admin access token was provided, but the x-stack-request-type header is missing. Set it to 'client', 'server', or 'admin' as appropriate."
    ], ()=>[]);
const InvalidRequestType = createKnownErrorConstructor(InvalidProjectAuthentication, "INVALID_REQUEST_TYPE", (requestType)=>[
        400,
        "The x-stack-request-type header must be 'client', 'server', or 'admin', but was '".concat(requestType, "'.")
    ], (json)=>{
    var _json_details;
    var _json_details_requestType;
    return [
        (_json_details_requestType = (_json_details = json.details) === null || _json_details === void 0 ? void 0 : _json_details.requestType) !== null && _json_details_requestType !== void 0 ? _json_details_requestType : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["throwErr"])("requestType not found in InvalidRequestType details")
    ];
});
const RequestTypeWithoutProjectId = createKnownErrorConstructor(InvalidProjectAuthentication, "REQUEST_TYPE_WITHOUT_PROJECT_ID", (requestType)=>[
        400,
        "The x-stack-request-type header was '".concat(requestType, "', but the x-stack-project-id header was not provided."),
        {
            requestType
        }
    ], (json)=>[
        json.requestType
    ]);
const InvalidPublishableClientKey = createKnownErrorConstructor(InvalidProjectAuthentication, "INVALID_PUBLISHABLE_CLIENT_KEY", ()=>[
        401,
        "The publishable key is not valid for the given project. Does the project and/or the key exist?"
    ], ()=>[]);
const InvalidSecretServerKey = createKnownErrorConstructor(InvalidProjectAuthentication, "INVALID_SECRET_SERVER_KEY", ()=>[
        401,
        "The secret server key is not valid for the given project. Does the project and/or the key exist?"
    ], ()=>[]);
const InvalidSuperSecretAdminKey = createKnownErrorConstructor(InvalidProjectAuthentication, "INVALID_SUPER_SECRET_ADMIN_KEY", ()=>[
        401,
        "The super secret admin key is not valid for the given project. Does the project and/or the key exist?"
    ], ()=>[]);
const InvalidAdminAccessToken = createKnownErrorConstructor(InvalidProjectAuthentication, "INVALID_ADMIN_ACCESS_TOKEN", "inherit", "inherit");
const UnparsableAdminAccessToken = createKnownErrorConstructor(InvalidAdminAccessToken, "UNPARSABLE_ADMIN_ACCESS_TOKEN", ()=>[
        401,
        "Admin access token is not parsable."
    ], ()=>[]);
const AdminAccessTokenExpired = createKnownErrorConstructor(InvalidAdminAccessToken, "ADMIN_ACCESS_TOKEN_EXPIRED", ()=>[
        401,
        "Admin access token has expired. Please refresh it and try again."
    ], ()=>[]);
const InvalidProjectForAdminAccessToken = createKnownErrorConstructor(InvalidAdminAccessToken, "INVALID_PROJECT_FOR_ADMIN_ACCESS_TOKEN", ()=>[
        401,
        "Admin access token not valid for this project."
    ], ()=>[]);
const AdminAccessTokenIsNotAdmin = createKnownErrorConstructor(InvalidAdminAccessToken, "ADMIN_ACCESS_TOKEN_IS_NOT_ADMIN", ()=>[
        401,
        "Admin access token does not have the required permissions to access this project."
    ], ()=>[]);
const ProjectAuthenticationRequired = createKnownErrorConstructor(ProjectAuthenticationError, "PROJECT_AUTHENTICATION_REQUIRED", "inherit", "inherit");
const ClientAuthenticationRequired = createKnownErrorConstructor(ProjectAuthenticationRequired, "CLIENT_AUTHENTICATION_REQUIRED", ()=>[
        401,
        "The publishable client key must be provided."
    ], ()=>[]);
const ServerAuthenticationRequired = createKnownErrorConstructor(ProjectAuthenticationRequired, "SERVER_AUTHENTICATION_REQUIRED", ()=>[
        401,
        "The secret server key must be provided."
    ], ()=>[]);
const ClientOrServerAuthenticationRequired = createKnownErrorConstructor(ProjectAuthenticationRequired, "CLIENT_OR_SERVER_AUTHENTICATION_REQUIRED", ()=>[
        401,
        "Either the publishable client key or the secret server key must be provided."
    ], ()=>[]);
const ClientOrAdminAuthenticationRequired = createKnownErrorConstructor(ProjectAuthenticationRequired, "CLIENT_OR_ADMIN_AUTHENTICATION_REQUIRED", ()=>[
        401,
        "Either the publishable client key or the super secret admin key must be provided."
    ], ()=>[]);
const ClientOrServerOrAdminAuthenticationRequired = createKnownErrorConstructor(ProjectAuthenticationRequired, "CLIENT_OR_SERVER_OR_ADMIN_AUTHENTICATION_REQUIRED", ()=>[
        401,
        "Either the publishable client key, the secret server key, or the super secret admin key must be provided."
    ], ()=>[]);
const AdminAuthenticationRequired = createKnownErrorConstructor(ProjectAuthenticationRequired, "ADMIN_AUTHENTICATION_REQUIRED", ()=>[
        401,
        "The super secret admin key must be provided."
    ], ()=>[]);
const ExpectedInternalProject = createKnownErrorConstructor(ProjectAuthenticationError, "EXPECTED_INTERNAL_PROJECT", ()=>[
        401,
        "The project ID is expected to be internal."
    ], ()=>[]);
const SessionAuthenticationError = createKnownErrorConstructor(KnownError, "SESSION_AUTHENTICATION_ERROR", "inherit", "inherit");
const InvalidSessionAuthentication = createKnownErrorConstructor(SessionAuthenticationError, "INVALID_SESSION_AUTHENTICATION", "inherit", "inherit");
const InvalidAccessToken = createKnownErrorConstructor(InvalidSessionAuthentication, "INVALID_ACCESS_TOKEN", "inherit", "inherit");
const UnparsableAccessToken = createKnownErrorConstructor(InvalidAccessToken, "UNPARSABLE_ACCESS_TOKEN", ()=>[
        401,
        "Access token is not parsable."
    ], ()=>[]);
const AccessTokenExpired = createKnownErrorConstructor(InvalidAccessToken, "ACCESS_TOKEN_EXPIRED", ()=>[
        401,
        "Access token has expired. Please refresh it and try again."
    ], ()=>[]);
const InvalidProjectForAccessToken = createKnownErrorConstructor(InvalidAccessToken, "INVALID_PROJECT_FOR_ACCESS_TOKEN", ()=>[
        401,
        "Access token not valid for this project."
    ], ()=>[]);
const SessionUserEmailNotVerified = createKnownErrorConstructor(InvalidSessionAuthentication, "SESSION_USER_EMAIL_NOT_VERIFIED", ()=>[
        401,
        "User e-mail not verified, but is required by the project."
    ], ()=>[]);
const SessionAuthenticationRequired = createKnownErrorConstructor(SessionAuthenticationError, "SESSION_AUTHENTICATION_REQUIRED", ()=>[
        401,
        "Session required for this request."
    ], ()=>[]);
const RefreshTokenError = createKnownErrorConstructor(KnownError, "INVALID_REFRESH_TOKEN", "inherit", "inherit");
const ProviderRejected = createKnownErrorConstructor(RefreshTokenError, "PROVIDER_REJECTED", ()=>[
        401,
        "The provider refused to refresh their token."
    ], ()=>[]);
const InvalidRefreshToken = createKnownErrorConstructor(RefreshTokenError, "REFRESH_TOKEN_EXPIRED", ()=>[
        401,
        "Refresh token has expired. A new refresh token requires reauthentication."
    ], ()=>[]);
const UserEmailAlreadyExists = createKnownErrorConstructor(KnownError, "USER_EMAIL_ALREADY_EXISTS", ()=>[
        400,
        "User already exists."
    ], ()=>[]);
const UserNotFound = createKnownErrorConstructor(KnownError, "USER_NOT_FOUND", ()=>[
        404,
        "User not found."
    ], ()=>[]);
const ApiKeyNotFound = createKnownErrorConstructor(KnownError, "API_KEY_NOT_FOUND", ()=>[
        404,
        "API key not found."
    ], ()=>[]);
const ProjectNotFound = createKnownErrorConstructor(KnownError, "PROJECT_NOT_FOUND", ()=>[
        404,
        "Project not found or is not accessible with the current user."
    ], ()=>[]);
const EmailPasswordMismatch = createKnownErrorConstructor(KnownError, "EMAIL_PASSWORD_MISMATCH", ()=>[
        400,
        "Wrong e-mail or password."
    ], ()=>[]);
const RedirectUrlNotWhitelisted = createKnownErrorConstructor(KnownError, "REDIRECT_URL_NOT_WHITELISTED", ()=>[
        400,
        "Redirect URL not whitelisted."
    ], ()=>[]);
const PasswordRequirementsNotMet = createKnownErrorConstructor(KnownError, "PASSWORD_REQUIREMENTS_NOT_MET", "inherit", "inherit");
const PasswordTooShort = createKnownErrorConstructor(PasswordRequirementsNotMet, "PASSWORD_TOO_SHORT", (minLength)=>[
        400,
        "Password too short. Minimum length is ".concat(minLength, "."),
        {
            minLength
        }
    ], (json)=>{
    var _json_details;
    var _json_details_minLength;
    return [
        (_json_details_minLength = (_json_details = json.details) === null || _json_details === void 0 ? void 0 : _json_details.minLength) !== null && _json_details_minLength !== void 0 ? _json_details_minLength : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["throwErr"])("minLength not found in PasswordTooShort details")
    ];
});
const PasswordTooLong = createKnownErrorConstructor(PasswordRequirementsNotMet, "PASSWORD_TOO_LONG", (maxLength)=>[
        400,
        "Password too long. Maximum length is ".concat(maxLength, "."),
        {
            maxLength
        }
    ], (json)=>{
    var _json_details;
    var _json_details_maxLength;
    return [
        (_json_details_maxLength = (_json_details = json.details) === null || _json_details === void 0 ? void 0 : _json_details.maxLength) !== null && _json_details_maxLength !== void 0 ? _json_details_maxLength : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["throwErr"])("maxLength not found in PasswordTooLong details")
    ];
});
const EmailVerificationError = createKnownErrorConstructor(KnownError, "EMAIL_VERIFICATION_ERROR", "inherit", "inherit");
const EmailVerificationCodeError = createKnownErrorConstructor(EmailVerificationError, "EMAIL_VERIFICATION_CODE_ERROR", "inherit", "inherit");
const EmailVerificationCodeNotFound = createKnownErrorConstructor(EmailVerificationCodeError, "EMAIL_VERIFICATION_CODE_NOT_FOUND", ()=>[
        404,
        "The e-mail verification code does not exist for this project."
    ], ()=>[]);
const EmailVerificationCodeExpired = createKnownErrorConstructor(EmailVerificationCodeError, "EMAIL_VERIFICATION_CODE_EXPIRED", ()=>[
        400,
        "The e-mail verification code has expired."
    ], ()=>[]);
const EmailVerificationCodeAlreadyUsed = createKnownErrorConstructor(EmailVerificationCodeError, "EMAIL_VERIFICATION_CODE_ALREADY_USED", ()=>[
        400,
        "The e-mail verification link has already been used."
    ], ()=>[]);
const MagicLinkError = createKnownErrorConstructor(KnownError, "MAGIC_LINK_ERROR", "inherit", "inherit");
const MagicLinkCodeError = createKnownErrorConstructor(MagicLinkError, "MAGIC_LINK_CODE_ERROR", "inherit", "inherit");
const MagicLinkCodeNotFound = createKnownErrorConstructor(MagicLinkCodeError, "MAGIC_LINK_CODE_NOT_FOUND", ()=>[
        404,
        "The e-mail verification code does not exist for this project."
    ], ()=>[]);
const MagicLinkCodeExpired = createKnownErrorConstructor(MagicLinkCodeError, "MAGIC_LINK_CODE_EXPIRED", ()=>[
        400,
        "The e-mail verification code has expired."
    ], ()=>[]);
const MagicLinkCodeAlreadyUsed = createKnownErrorConstructor(MagicLinkCodeError, "MAGIC_LINK_CODE_ALREADY_USED", ()=>[
        400,
        "The e-mail verification link has already been used."
    ], ()=>[]);
const PasswordMismatch = createKnownErrorConstructor(KnownError, "PASSWORD_MISMATCH", ()=>[
        400,
        "Passwords do not match."
    ], ()=>[]);
const PasswordResetError = createKnownErrorConstructor(KnownError, "PASSWORD_RESET_ERROR", "inherit", "inherit");
const PasswordResetCodeError = createKnownErrorConstructor(PasswordResetError, "PASSWORD_RESET_CODE_ERROR", "inherit", "inherit");
const PasswordResetCodeNotFound = createKnownErrorConstructor(PasswordResetCodeError, "PASSWORD_RESET_CODE_NOT_FOUND", ()=>[
        404,
        "The password reset code does not exist for this project."
    ], ()=>[]);
const PasswordResetCodeExpired = createKnownErrorConstructor(PasswordResetCodeError, "PASSWORD_RESET_CODE_EXPIRED", ()=>[
        400,
        "The password reset code has expired."
    ], ()=>[]);
const PasswordResetCodeAlreadyUsed = createKnownErrorConstructor(PasswordResetCodeError, "PASSWORD_RESET_CODE_ALREADY_USED", ()=>[
        400,
        "The password reset code has already been used."
    ], ()=>[]);
const EmailAlreadyVerified = createKnownErrorConstructor(KnownError, "EMAIL_ALREADY_VERIFIED", ()=>[
        400,
        "The e-mail is already verified."
    ], ()=>[]);
const PermissionNotFound = createKnownErrorConstructor(KnownError, "PERMISSION_NOT_FOUND", (permissionId)=>[
        404,
        "Permission ".concat(permissionId, " not found. Make sure you created it on the dashboard."),
        {
            permissionId
        }
    ], (json)=>[
        json.details.permissionId
    ]);
const PermissionScopeMismatch = createKnownErrorConstructor(KnownError, "PERMISSION_SCOPE_MISMATCH", (permissionId, permissionScope, testScope)=>{
    return [
        400,
        "The scope of the permission with ID ".concat(permissionId, " is `").concat(permissionScope.type, "` but you tested against permissions of scope `").concat(testScope.type, "`. ").concat({
            "global": "Please don't specify any teams when using global permissions. For example: `user.hasPermission(".concat(JSON.stringify(permissionId), ")`."),
            "any-team": "Please specify the team. For example: `user.hasPermission(team, ".concat(JSON.stringify(permissionId), ")`."),
            "specific-team": "Please specify the team. For example: `user.hasPermission(team, ".concat(JSON.stringify(permissionId), ")`.")
        }[permissionScope.type]),
        {
            permissionId,
            permissionScope,
            testScope
        }
    ];
}, (json)=>[
        json.details.permissionId,
        json.details.permissionScope,
        json.details.testScope
    ]);
const UserNotInTeam = createKnownErrorConstructor(KnownError, "USER_NOT_IN_TEAM", (userId, teamId)=>[
        400,
        "User ".concat(userId, " is not in team ").concat(teamId, "."),
        {
            userId,
            teamId
        }
    ], (json)=>[
        json.details.userId,
        json.details.teamId
    ]);
const TeamNotFound = createKnownErrorConstructor(KnownError, "TEAM_NOT_FOUND", (teamId)=>[
        404,
        "Team ".concat(teamId, " not found."),
        {
            teamId
        }
    ], (json)=>[
        json.details.teamId
    ]);
const KnownErrors = {
    UnsupportedError,
    BodyParsingError,
    SchemaError,
    AllOverloadsFailed,
    ProjectAuthenticationError,
    InvalidProjectAuthentication,
    ProjectKeyWithoutRequestType,
    InvalidRequestType,
    RequestTypeWithoutProjectId,
    InvalidPublishableClientKey,
    InvalidSecretServerKey,
    InvalidSuperSecretAdminKey,
    InvalidAdminAccessToken,
    UnparsableAdminAccessToken,
    AdminAccessTokenExpired,
    InvalidProjectForAdminAccessToken,
    AdminAccessTokenIsNotAdmin,
    ProjectAuthenticationRequired,
    ClientAuthenticationRequired,
    ServerAuthenticationRequired,
    ClientOrServerAuthenticationRequired,
    ClientOrAdminAuthenticationRequired,
    ClientOrServerOrAdminAuthenticationRequired,
    AdminAuthenticationRequired,
    ExpectedInternalProject,
    SessionAuthenticationError,
    InvalidSessionAuthentication,
    InvalidAccessToken,
    UnparsableAccessToken,
    AccessTokenExpired,
    InvalidProjectForAccessToken,
    SessionUserEmailNotVerified,
    SessionAuthenticationRequired,
    RefreshTokenError,
    ProviderRejected,
    InvalidRefreshToken,
    UserEmailAlreadyExists,
    UserNotFound,
    ApiKeyNotFound,
    ProjectNotFound,
    EmailPasswordMismatch,
    RedirectUrlNotWhitelisted,
    PasswordRequirementsNotMet,
    PasswordTooShort,
    PasswordTooLong,
    EmailVerificationError,
    EmailVerificationCodeError,
    EmailVerificationCodeNotFound,
    EmailVerificationCodeExpired,
    EmailVerificationCodeAlreadyUsed,
    MagicLinkError,
    MagicLinkCodeError,
    MagicLinkCodeNotFound,
    MagicLinkCodeExpired,
    MagicLinkCodeAlreadyUsed,
    PasswordResetError,
    PasswordResetCodeError,
    PasswordResetCodeNotFound,
    PasswordResetCodeExpired,
    PasswordResetCodeAlreadyUsed,
    PasswordMismatch,
    EmailAlreadyVerified,
    PermissionNotFound,
    PermissionScopeMismatch,
    TeamNotFound
};
// ensure that all known error codes are unique
const knownErrorCodes = new Set();
for (const [_, KnownError] of Object.entries(KnownErrors)){
    if (knownErrorCodes.has(KnownError.errorCode)) {
        throw new Error("Duplicate known error code: ".concat(KnownError.errorCode));
    }
    knownErrorCodes.add(KnownError.errorCode);
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/bytes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeBase32",
    ()=>decodeBase32,
    "encodeBase32",
    ()=>encodeBase32
]);
const crockfordAlphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const crockfordReplacements = new Map([
    [
        "o",
        "0"
    ],
    [
        "i",
        "1"
    ],
    [
        "l",
        "1"
    ]
]);
function encodeBase32(input) {
    let bits = 0;
    let value = 0;
    let output = "";
    for(let i = 0; i < input.length; i++){
        value = value << 8 | input[i];
        bits += 8;
        while(bits >= 5){
            output += crockfordAlphabet[value >>> bits - 5 & 31];
            bits -= 5;
        }
    }
    if (bits > 0) {
        output += crockfordAlphabet[value << 5 - bits & 31];
    }
    return output;
}
function decodeBase32(input) {
    const output = new Uint8Array(input.length * 5 / 8 | 0);
    let bits = 0;
    let value = 0;
    let outputIndex = 0;
    for(let i = 0; i < input.length; i++){
        let char = input[i].toLowerCase();
        if (char === " ") continue;
        if (crockfordReplacements.has(char)) {
            char = crockfordReplacements.get(char);
        }
        const index = crockfordAlphabet.indexOf(char);
        if (index === -1) {
            throw new Error("Invalid character: ".concat(char));
        }
        value = value << 5 | index;
        bits += 5;
        if (bits >= 8) {
            output[outputIndex++] = value >>> bits - 8 & 255;
            bits -= 8;
        }
    }
    return output;
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/crypto.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateSecureRandomString",
    ()=>generateSecureRandomString
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$bytes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/bytes.js [app-client] (ecmascript)");
;
function generateSecureRandomString() {
    let minBitsOfEntropy = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 224;
    const base32CharactersCount = Math.ceil(minBitsOfEntropy / 5);
    const bytesCount = Math.ceil(base32CharactersCount * 5 / 8);
    const randomBytes = globalThis.crypto.getRandomValues(new Uint8Array(bytesCount));
    const str = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$bytes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["encodeBase32"])(randomBytes);
    return str.slice(str.length - base32CharactersCount).toLowerCase();
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/clientInterface.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StackClientInterface",
    ()=>StackClientInterface,
    "getProductionModeErrors",
    ()=>getProductionModeErrors,
    "sharedProviders",
    ()=>sharedProviders,
    "standardProviders",
    ()=>standardProviders,
    "toSharedProvider",
    ()=>toSharedProvider,
    "toStandardProvider",
    ()=>toStandardProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/oauth4webapi/build/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/results.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$stores$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/stores.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/known-errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$sc$2f$dist$2f$index$2e$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-sc/dist/index.client.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$crypto$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/crypto.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
const sharedProviders = [
    "shared-github",
    "shared-google",
    "shared-facebook",
    "shared-microsoft"
];
const standardProviders = [
    "github",
    "facebook",
    "google",
    "microsoft"
];
function toStandardProvider(provider) {
    return provider.replace("shared-", "");
}
function toSharedProvider(provider) {
    return "shared-" + provider;
}
class StackClientInterface {
    get projectId() {
        return this.options.projectId;
    }
    getApiUrl() {
        return this.options.baseUrl + "/api/v1";
    }
    async refreshAccessToken(tokenStore) {
        if (!('publishableClientKey' in this.options)) {
            // TODO fix
            throw new Error("Admin session token is currently not supported for fetching new access token");
        }
        const refreshToken = (await tokenStore.getOrWait()).refreshToken;
        if (!refreshToken) {
            tokenStore.set({
                accessToken: null,
                refreshToken: null
            });
            return;
        }
        const as = {
            issuer: this.options.baseUrl,
            algorithm: 'oauth2',
            token_endpoint: this.getApiUrl() + '/auth/token'
        };
        const client = {
            client_id: this.projectId,
            client_secret: this.options.publishableClientKey,
            token_endpoint_auth_method: 'client_secret_basic'
        };
        const rawResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["refreshTokenGrantRequest"](as, client, refreshToken);
        const response = await this._processResponse(rawResponse);
        if (response.status === "error") {
            const error = response.error;
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].RefreshTokenError) {
                return tokenStore.set({
                    accessToken: null,
                    refreshToken: null
                });
            }
            throw error;
        }
        if (!response.data.ok) {
            const body = await response.data.text();
            throw new Error("Failed to send refresh token request: ".concat(response.status, " ").concat(body));
        }
        let challenges;
        if (challenges = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseWwwAuthenticateChallenges"](response.data)) {
            // TODO Handle WWW-Authenticate Challenges as needed
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackAssertionError"]("OAuth WWW-Authenticate challenge not implemented", {
                challenges
            });
        }
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["processRefreshTokenResponse"](as, client, response.data);
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isOAuth2Error"](result)) {
            // TODO Handle OAuth 2.0 response body error
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackAssertionError"]("OAuth error", {
                result
            });
        }
        tokenStore.update((old)=>{
            var _result_access_token, _result_refresh_token, _ref;
            return {
                accessToken: (_result_access_token = result.access_token) !== null && _result_access_token !== void 0 ? _result_access_token : null,
                refreshToken: (_ref = (_result_refresh_token = result.refresh_token) !== null && _result_refresh_token !== void 0 ? _result_refresh_token : old === null || old === void 0 ? void 0 : old.refreshToken) !== null && _ref !== void 0 ? _ref : null
            };
        });
    }
    async sendClientRequest(path, requestOptions, tokenStoreOrNull) {
        let requestType = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "client";
        const tokenStore = tokenStoreOrNull !== null && tokenStoreOrNull !== void 0 ? tokenStoreOrNull : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$stores$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AsyncStore"]({
            accessToken: null,
            refreshToken: null
        });
        return await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].orThrowAsync(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].retry(()=>this.sendClientRequestInner(path, requestOptions, tokenStore, requestType), 5, {
            exponentialDelayBase: 1000
        }));
    }
    async sendClientRequestAndCatchKnownError(path, requestOptions, tokenStoreOrNull, errorsToCatch) {
        try {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(await this.sendClientRequest(path, requestOptions, tokenStoreOrNull));
        } catch (e) {
            for (const errorType of errorsToCatch){
                if (e instanceof errorType) {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(e);
                }
            }
            throw e;
        }
    }
    async sendClientRequestInner(path, options, /**
     * This object will be modified for future retries, so it should be passed by reference.
     */ tokenStore, requestType) {
        var _this, _this_options_projectOwnerTokens;
        let tokenObj = await tokenStore.getOrWait();
        if (!tokenObj.accessToken && tokenObj.refreshToken) {
            await this.refreshAccessToken(tokenStore);
            tokenObj = await tokenStore.getOrWait();
        }
        // all requests should be dynamic to prevent Next.js caching
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$sc$2f$dist$2f$index$2e$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cookies"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$sc$2f$dist$2f$index$2e$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cookies"] === void 0 ? void 0 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$sc$2f$dist$2f$index$2e$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cookies"])();
        const url = this.getApiUrl() + path;
        var _accessToken;
        const params = {
            /**
             * This fetch may be cross-origin, in which case we don't want to send cookies of the
             * original origin (this is the default behaviour of `credentials`).
             *
             * To help debugging, also omit cookies on same-origin, so we don't accidentally
             * implement reliance on cookies anywhere.
             */ credentials: "omit",
            ...options,
            headers: {
                "X-Stack-Override-Error-Status": "true",
                "X-Stack-Project-Id": this.projectId,
                "X-Stack-Request-Type": requestType,
                "X-Stack-Client-Version": this.options.clientVersion,
                ...tokenObj.accessToken ? {
                    "Authorization": "StackSession " + tokenObj.accessToken,
                    "X-Stack-Access-Token": tokenObj.accessToken
                } : {},
                ...tokenObj.refreshToken ? {
                    "X-Stack-Refresh-Token": tokenObj.refreshToken
                } : {},
                ...'publishableClientKey' in this.options ? {
                    "X-Stack-Publishable-Client-Key": this.options.publishableClientKey
                } : {},
                ...'projectOwnerTokens' in this.options ? {
                    "X-Stack-Admin-Access-Token": (_accessToken = (_this = await ((_this_options_projectOwnerTokens = this.options.projectOwnerTokens) === null || _this_options_projectOwnerTokens === void 0 ? void 0 : _this_options_projectOwnerTokens.getOrWait())) === null || _this === void 0 ? void 0 : _this.accessToken) !== null && _accessToken !== void 0 ? _accessToken : ""
                } : {},
                "X-Stack-Random-Nonce": (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$crypto$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateSecureRandomString"])(),
                ...options.headers
            },
            cache: "no-store"
        };
        const rawRes = await fetch(url, params);
        const processedRes = await this._processResponse(rawRes);
        if (processedRes.status === "error") {
            // If the access token is expired, reset it and retry
            if (processedRes.error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].InvalidAccessToken) {
                tokenStore.set({
                    accessToken: null,
                    refreshToken: tokenObj.refreshToken
                });
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(new Error("Access token expired"));
            }
            // Known errors are client side errors, and should hence not be retried (except for access token expired above).
            // Hence, throw instead of returning an error
            throw processedRes.error;
        }
        const res = Object.assign(processedRes.data, {
            usedTokens: tokenObj
        });
        if (res.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(res);
        } else {
            const error = await res.text();
            // Do not retry, throw error instead of returning one
            throw new Error("Failed to send request to ".concat(url, ": ").concat(res.status, " ").concat(error));
        }
    }
    async _processResponse(rawRes) {
        let res = rawRes;
        if (rawRes.headers.has("x-stack-actual-status")) {
            const actualStatus = Number(rawRes.headers.get("x-stack-actual-status"));
            res = new Response(rawRes.body, {
                status: actualStatus,
                statusText: rawRes.statusText,
                headers: rawRes.headers
            });
        }
        // Handle known errors
        if (res.headers.has("x-stack-known-error")) {
            const errorJson = await res.json();
            if (res.headers.get("x-stack-known-error") !== errorJson.code) {
                throw new Error("Mismatch between x-stack-known-error header and error code in body; the server's response is invalid");
            }
            const error = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownError"].fromJson(errorJson);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(error);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(res);
    }
    async sendForgotPasswordEmail(email, redirectUrl) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/forgot-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                redirectUrl
            })
        }, null, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].UserNotFound
        ]);
        if (res.status === "error") {
            return res.error;
        }
    }
    async sendVerificationEmail(emailVerificationRedirectUrl, tokenStore) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/send-verification-email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                emailVerificationRedirectUrl
            })
        }, tokenStore, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].EmailAlreadyVerified
        ]);
        if (res.status === "error") {
            return res.error;
        }
    }
    async sendMagicLinkEmail(email, redirectUrl) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/send-magic-link", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                redirectUrl
            })
        }, null, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].RedirectUrlNotWhitelisted
        ]);
        if (res.status === "error") {
            return res.error;
        }
    }
    async resetPassword(options) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/password-reset", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(options)
        }, null, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].PasswordResetError
        ]);
        if (res.status === "error") {
            return res.error;
        }
    }
    async updatePassword(options, tokenStore) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/update-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(options)
        }, tokenStore, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].PasswordMismatch,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].PasswordRequirementsNotMet
        ]);
        if (res.status === "error") {
            return res.error;
        }
    }
    async verifyPasswordResetCode(code) {
        const res = await this.resetPassword({
            code,
            onlyVerifyCode: true
        });
        if (res && !(res instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].PasswordResetCodeError)) {
            throw res;
        }
        return res;
    }
    async verifyEmail(code) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/email-verification", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                code
            })
        }, null, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].EmailVerificationError
        ]);
        if (res.status === "error") {
            return res.error;
        }
    }
    async signInWithCredential(email, password, tokenStore) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/signin", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        }, tokenStore, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].EmailPasswordMismatch
        ]);
        if (res.status === "error") {
            return res.error;
        }
        const result = await res.data.json();
        tokenStore.set({
            accessToken: result.accessToken,
            refreshToken: result.refreshToken
        });
    }
    async signUpWithCredential(email, password, emailVerificationRedirectUrl, tokenStore) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/signup", {
            headers: {
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify({
                email,
                password,
                emailVerificationRedirectUrl
            })
        }, tokenStore, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].UserEmailAlreadyExists,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].PasswordRequirementsNotMet
        ]);
        if (res.status === "error") {
            return res.error;
        }
        const result = await res.data.json();
        tokenStore.set({
            accessToken: result.accessToken,
            refreshToken: result.refreshToken
        });
    }
    async signInWithMagicLink(code, tokenStore) {
        const res = await this.sendClientRequestAndCatchKnownError("/auth/magic-link-verification", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                code
            })
        }, null, [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KnownErrors"].MagicLinkError
        ]);
        if (res.status === "error") {
            return res.error;
        }
        const result = await res.data.json();
        tokenStore.set({
            accessToken: result.accessToken,
            refreshToken: result.refreshToken
        });
        return {
            newUser: result.newUser
        };
    }
    async getOAuthUrl(provider, redirectUrl, codeChallenge, state) {
        const updatedRedirectUrl = new URL(redirectUrl);
        for (const key of [
            "code",
            "state"
        ]){
            if (updatedRedirectUrl.searchParams.has(key)) {
                console.warn("Redirect URL already contains " + key + " parameter, removing it as it will be overwritten by the OAuth callback");
            }
            updatedRedirectUrl.searchParams.delete(key);
        }
        if (!('publishableClientKey' in this.options)) {
            // TODO fix
            throw new Error("Admin session token is currently not supported for OAuth");
        }
        const url = new URL(this.getApiUrl() + "/auth/authorize/" + provider.toLowerCase());
        url.searchParams.set("client_id", this.projectId);
        url.searchParams.set("client_secret", this.options.publishableClientKey);
        url.searchParams.set("redirect_uri", updatedRedirectUrl.toString());
        url.searchParams.set("scope", "openid");
        url.searchParams.set("state", state);
        url.searchParams.set("grant_type", "authorization_code");
        url.searchParams.set("code_challenge", codeChallenge);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("response_type", "code");
        return url.toString();
    }
    async callOAuthCallback(oauthParams, redirectUri, codeVerifier, state, tokenStore) {
        if (!('publishableClientKey' in this.options)) {
            // TODO fix
            throw new Error("Admin session token is currently not supported for OAuth");
        }
        const as = {
            issuer: this.options.baseUrl,
            algorithm: 'oauth2',
            token_endpoint: this.getApiUrl() + '/auth/token'
        };
        const client = {
            client_id: this.projectId,
            client_secret: this.options.publishableClientKey,
            token_endpoint_auth_method: 'client_secret_basic'
        };
        const params = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateAuthResponse"](as, client, oauthParams, state);
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isOAuth2Error"](params)) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackAssertionError"]("Error validating OAuth response", {
                params
            }); // Handle OAuth 2.0 redirect error
        }
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authorizationCodeGrantRequest"](as, client, params, redirectUri, codeVerifier);
        let challenges;
        if (challenges = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseWwwAuthenticateChallenges"](response)) {
            // TODO Handle WWW-Authenticate Challenges as needed
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackAssertionError"]("OAuth WWW-Authenticate challenge not implemented", {
                challenges
            });
        }
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["processAuthorizationCodeOAuth2Response"](as, client, response);
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$oauth4webapi$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isOAuth2Error"](result)) {
            // TODO Handle OAuth 2.0 response body error
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackAssertionError"]("OAuth error", {
                result
            });
        }
        tokenStore.update((old)=>{
            var _result_access_token, _result_refresh_token, _ref;
            return {
                accessToken: (_result_access_token = result.access_token) !== null && _result_access_token !== void 0 ? _result_access_token : null,
                refreshToken: (_ref = (_result_refresh_token = result.refresh_token) !== null && _result_refresh_token !== void 0 ? _result_refresh_token : old === null || old === void 0 ? void 0 : old.refreshToken) !== null && _ref !== void 0 ? _ref : null
            };
        });
        return result;
    }
    async signOut(tokenStore) {
        const tokenObj = await tokenStore.getOrWait();
        var _tokenObj_refreshToken;
        const res = await this.sendClientRequest("/auth/signout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                refreshToken: (_tokenObj_refreshToken = tokenObj.refreshToken) !== null && _tokenObj_refreshToken !== void 0 ? _tokenObj_refreshToken : ""
            })
        }, tokenStore);
        await res.json();
        tokenStore.set({
            accessToken: null,
            refreshToken: null
        });
    }
    async getClientUserByToken(tokenStore) {
        const response = await this.sendClientRequest("/current-user", {}, tokenStore);
        const user = await response.json();
        if (!user) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(new Error("Failed to get user"));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(user);
    }
    async listClientUserTeamPermissions(options, tokenStore) {
        const response = await this.sendClientRequest("/current-user/teams/".concat(options.teamId, "/permissions?type=").concat(options.type, "&direct=").concat(options.direct), {}, tokenStore);
        const permissions = await response.json();
        return permissions;
    }
    async listClientUserTeams(tokenStore) {
        const response = await this.sendClientRequest("/current-user/teams", {}, tokenStore);
        const teams = await response.json();
        return teams;
    }
    async getClientProject() {
        const response = await this.sendClientRequest("/projects/" + this.options.projectId, {}, null);
        const project = await response.json();
        if (!project) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(new Error("Failed to get project"));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(project);
    }
    async setClientUserCustomizableData(update, tokenStore) {
        await this.sendClientRequest("/current-user", {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(update)
        }, tokenStore);
    }
    async listProjects(tokenStore) {
        const response = await this.sendClientRequest("/projects", {}, tokenStore);
        if (!response.ok) {
            throw new Error("Failed to list projects: " + response.status + " " + await response.text());
        }
        const json = await response.json();
        return json;
    }
    async createProject(project, tokenStore) {
        const fetchResponse = await this.sendClientRequest("/projects", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(project)
        }, tokenStore);
        if (!fetchResponse.ok) {
            throw new Error("Failed to create project: " + fetchResponse.status + " " + await fetchResponse.text());
        }
        const json = await fetchResponse.json();
        return json;
    }
    constructor(options){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "options", void 0);
        this.options = options;
    // nothing here
    }
}
function getProductionModeErrors(project) {
    const errors = [];
    const fixUrlRelative = "/projects/".concat(project.id, "/domains");
    if (project.evaluatedConfig.allowLocalhost) {
        errors.push({
            errorMessage: "Localhost is not allowed in production mode, turn off 'Allow localhost' in project settings",
            fixUrlRelative
        });
    }
    for (const { domain } of project.evaluatedConfig.domains){
        let url;
        try {
            url = new URL(domain);
        } catch (e) {
            errors.push({
                errorMessage: "Domain should be a valid URL: " + domain,
                fixUrlRelative
            });
            continue;
        }
        if (url.hostname === "localhost") {
            errors.push({
                errorMessage: "Domain should not be localhost: " + domain,
                fixUrlRelative
            });
        } else if (!url.hostname.includes(".") || url.hostname.match(/\d+(\.\d+)*/)) {
            errors.push({
                errorMessage: "Not a valid domain" + domain,
                fixUrlRelative
            });
        } else if (url.protocol !== "https:") {
            errors.push({
                errorMessage: "Domain should be HTTPS: " + domain,
                fixUrlRelative
            });
        }
    }
    return errors;
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/serverInterface.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StackServerInterface",
    ()=>StackServerInterface
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$interface$2f$clientInterface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/clientInterface.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/results.js [app-client] (ecmascript)");
;
;
;
class StackServerInterface extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$interface$2f$clientInterface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackClientInterface"] {
    async sendServerRequest(path, options, tokenStore) {
        let requestType = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "server";
        return await this.sendClientRequest(path, {
            ...options,
            headers: {
                "x-stack-secret-server-key": "secretServerKey" in this.options ? this.options.secretServerKey : "",
                ...options.headers
            }
        }, tokenStore, requestType);
    }
    async getServerUserByToken(tokenStore) {
        const response = await this.sendServerRequest("/current-user?server=true", {}, tokenStore);
        const user = await response.json();
        if (!user) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(new Error("Failed to get user"));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(user);
    }
    async getServerUserById(userId) {
        const response = await this.sendServerRequest("/users/".concat(userId, "?server=true"), {}, null);
        const user = await response.json();
        if (!user) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(new Error("Failed to get user"));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(user);
    }
    async listServerUserTeamPermissions(options, tokenStore) {
        const response = await this.sendServerRequest("/current-user/teams/".concat(options.teamId, "/permissions?type=").concat(options.type, "&direct=").concat(options.direct, "&server=true"), {}, tokenStore);
        const permissions = await response.json();
        return permissions;
    }
    async listServerUserTeams(tokenStore) {
        const response = await this.sendServerRequest("/current-user/teams?server=true", {}, tokenStore);
        const teams = await response.json();
        return teams;
    }
    async listPermissionDefinitions() {
        const response = await this.sendServerRequest("/permission-definitions?server=true", {}, null);
        return await response.json();
    }
    async createPermissionDefinition(data) {
        const response = await this.sendServerRequest("/permission-definitions?server=true", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                ...data,
                scope: {
                    type: "any-team"
                }
            })
        }, null);
        return await response.json();
    }
    async updatePermissionDefinition(permissionId, data) {
        await this.sendServerRequest("/permission-definitions/".concat(permissionId, "?server=true"), {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(data)
        }, null);
    }
    async deletePermissionDefinition(permissionId) {
        await this.sendServerRequest("/permission-definitions/".concat(permissionId, "?server=true"), {
            method: "DELETE"
        }, null);
    }
    async listUsers() {
        const response = await this.sendServerRequest("/users?server=true", {}, null);
        return await response.json();
    }
    async listTeams() {
        const response = await this.sendServerRequest("/teams?server=true", {}, null);
        const json = await response.json();
        return json;
    }
    async listTeamMembers(teamId) {
        const response = await this.sendServerRequest("/teams/".concat(teamId, "/users?server=true"), {}, null);
        return await response.json();
    }
    async createTeam(data) {
        const response = await this.sendServerRequest("/teams?server=true", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(data)
        }, null);
        return await response.json();
    }
    async updateTeam(teamId, data) {
        await this.sendServerRequest("/teams/".concat(teamId, "?server=true"), {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(data)
        }, null);
    }
    async deleteTeam(teamId) {
        await this.sendServerRequest("/teams/".concat(teamId, "?server=true"), {
            method: "DELETE"
        }, null);
    }
    async addUserToTeam(options) {
        await this.sendServerRequest("/teams/".concat(options.teamId, "/users/").concat(options.userId, "?server=true"), {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({})
        }, null);
    }
    async removeUserFromTeam(options) {
        await this.sendServerRequest("/teams/".concat(options.teamId, "/users/").concat(options.userId, "?server=true"), {
            method: "DELETE",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({})
        }, null);
    }
    async setServerUserCustomizableData(userId, update) {
        await this.sendServerRequest("/users/".concat(userId, "?server=true"), {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(update)
        }, null);
    }
    async listTeamMemberPermissions(options) {
        const response = await this.sendServerRequest("/teams/".concat(options.teamId, "/users/").concat(options.userId, "/permissions?server=true&type=").concat(options.type, "&direct=").concat(options.direct), {}, null);
        return await response.json();
    }
    async grantTeamUserPermission(teamId, userId, permissionId, type) {
        await this.sendServerRequest("/teams/".concat(teamId, "/users/").concat(userId, "/permissions/").concat(permissionId, "?server=true"), {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                type
            })
        }, null);
    }
    async revokeTeamUserPermission(teamId, userId, permissionId, type) {
        await this.sendServerRequest("/teams/".concat(teamId, "/users/").concat(userId, "/permissions/").concat(permissionId, "?server=true"), {
            method: "DELETE",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                type
            })
        }, null);
    }
    async deleteServerUser(userId) {
        await this.sendServerRequest("/users/".concat(userId, "?server=true"), {
            method: "DELETE",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({})
        }, null);
    }
    constructor(options){
        super(options), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "options", void 0);
        this.options = options;
    }
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/adminInterface.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StackAdminInterface",
    ()=>StackAdminInterface
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$interface$2f$serverInterface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/serverInterface.js [app-client] (ecmascript)");
;
;
class StackAdminInterface extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$interface$2f$serverInterface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StackServerInterface"] {
    async sendAdminRequest(path, options, tokenStore) {
        let requestType = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "admin";
        return await this.sendServerRequest(path, {
            ...options,
            headers: {
                "x-stack-super-secret-admin-key": "superSecretAdminKey" in this.options ? this.options.superSecretAdminKey : "",
                ...options.headers
            }
        }, tokenStore, requestType);
    }
    async getProject(options) {
        const response = await this.sendAdminRequest("/projects/" + encodeURIComponent(this.projectId), {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(options !== null && options !== void 0 ? options : {})
        }, null);
        return await response.json();
    }
    async updateProject(update) {
        const response = await this.sendAdminRequest("/projects/" + encodeURIComponent(this.projectId), {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(update)
        }, null);
        return await response.json();
    }
    async createApiKeySet(options) {
        const response = await this.sendServerRequest("/api-keys", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(options)
        }, null);
        return await response.json();
    }
    async listApiKeySets() {
        const response = await this.sendAdminRequest("/api-keys", {}, null);
        const json = await response.json();
        return json.map((k)=>k);
    }
    async revokeApiKeySetById(id) {
        await this.sendAdminRequest("/api-keys/".concat(id), {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                revoke: true
            })
        }, null);
    }
    async getApiKeySet(id, tokenStore) {
        const response = await this.sendAdminRequest("/api-keys/".concat(id), {}, tokenStore);
        return await response.json();
    }
    constructor(options){
        super(options), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "options", void 0);
        this.options = options;
    }
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/index.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$interface$2f$clientInterface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/clientInterface.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$interface$2f$serverInterface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/serverInterface.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$interface$2f$adminInterface$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/interface/adminInterface.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$known$2d$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/known-errors.js [app-client] (ecmascript)");
;
;
;
;
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/react.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getNodeText",
    ()=>getNodeText,
    "suspend",
    ()=>suspend,
    "suspendIfSsr",
    ()=>suspendIfSsr
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_tagged_template_literal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_tagged_template_literal.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/promises.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$strings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/strings.js [app-client] (ecmascript)");
;
function _templateObject() {
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_tagged_template_literal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])([
        "\n        ",
        " attempted to display a loading indicator during SSR by falling back to the nearest Suspense boundary. If you see this error, it means no Suspense boundary was found, and no loading indicator could be displayed. Make sure you are not catching this error with try-catch, and that the component is rendered inside a Suspense boundary, for example by adding a `loading.tsx` file in your app directory.\n\n        See: https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout\n\n        More information on SSR and Suspense boundaries: https://react.dev/reference/react/Suspense#providing-a-fallback-for-server-errors-and-client-only-content\n      "
    ], [
        "\n        ",
        " attempted to display a loading indicator during SSR by falling back to the nearest Suspense boundary. If you see this error, it means no Suspense boundary was found, and no loading indicator could be displayed. Make sure you are not catching this error with try-catch, and that the component is rendered inside a Suspense boundary, for example by adding a \\`loading.tsx\\` file in your app directory.\n\n        See: https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout\n\n        More information on SSR and Suspense boundaries: https://react.dev/reference/react/Suspense#providing-a-fallback-for-server-errors-and-client-only-content\n      "
    ]);
    _templateObject = function() {
        return data;
    };
    return data;
}
;
;
;
function getNodeText(node) {
    if ([
        "number",
        "string"
    ].includes(typeof node)) {
        return "".concat(node);
    }
    if (!node) {
        return "";
    }
    if (Array.isArray(node)) {
        return node.map(getNodeText).join("");
    }
    if (typeof node === "object" && "props" in node) {
        return getNodeText(node.props.children);
    }
    throw new Error("Unknown node type: ".concat(typeof node));
}
function suspend() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["use"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["neverResolve"])());
    throw new Error("Somehow a Promise that never resolves was resolved?");
}
function suspendIfSsr(caller) {
    if (typeof window === "undefined") {
        const error = Object.assign(new Error((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$strings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deindent"])(_templateObject(), caller !== null && caller !== void 0 ? caller : "This code path")), {
            // set the digest so nextjs doesn't log the error
            // https://github.com/vercel/next.js/blob/d01d6d9c35a8c2725b3d74c1402ab76d4779a6cf/packages/next/src/shared/lib/lazy-dynamic/bailout-to-csr.ts#L14
            digest: "BAILOUT_TO_CLIENT_SIDE_RENDERING",
            reason: caller !== null && caller !== void 0 ? caller : "suspendIfSsr()"
        });
        throw error;
    }
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/objects.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Assumes both objects are primitives, arrays, or non-function plain objects, and compares them deeply.
 *
 * Note that since they are assumed to be plain objects, this function does not compare prototypes.
 */ __turbopack_context__.s([
    "deepPlainEquals",
    ()=>deepPlainEquals,
    "filterUndefined",
    ()=>filterUndefined,
    "omit",
    ()=>omit,
    "pick",
    ()=>pick,
    "typedAssign",
    ()=>typedAssign,
    "typedEntries",
    ()=>typedEntries,
    "typedFromEntries",
    ()=>typedFromEntries,
    "typedKeys",
    ()=>typedKeys,
    "typedValues",
    ()=>typedValues
]);
function deepPlainEquals(obj1, obj2) {
    if (typeof obj1 !== typeof obj2) return false;
    if (obj1 === obj2) return true;
    switch(typeof obj1){
        case 'object':
            {
                if (!obj1 || !obj2) return false;
                if (Array.isArray(obj1) || Array.isArray(obj2)) {
                    if (!Array.isArray(obj1) || !Array.isArray(obj2)) return false;
                    if (obj1.length !== obj2.length) return false;
                    return obj1.every((v, i)=>deepPlainEquals(v, obj2[i]));
                }
                const keys1 = Object.keys(obj1);
                const keys2 = Object.keys(obj2);
                if (keys1.length !== keys2.length) return false;
                return keys1.every((k)=>k in obj2 && deepPlainEquals(obj1[k], obj2[k]));
            }
        case 'undefined':
        case 'string':
        case 'number':
        case 'boolean':
        case 'bigint':
        case 'symbol':
        case 'function':
            {
                return false;
            }
        default:
            {
                throw new Error("Unexpected typeof " + typeof obj1);
            }
    }
}
function typedEntries(obj) {
    return Object.entries(obj);
}
function typedFromEntries(entries) {
    return Object.fromEntries(entries);
}
function typedKeys(obj) {
    return Object.keys(obj);
}
function typedValues(obj) {
    return Object.values(obj);
}
function typedAssign(target, source) {
    Object.assign(target, source);
}
function filterUndefined(obj) {
    return Object.fromEntries(Object.entries(obj).filter((param)=>{
        let [, v] = param;
        return v !== undefined;
    }));
}
function pick(obj, keys) {
    return Object.fromEntries(Object.entries(obj).filter((param)=>{
        let [k] = param;
        return keys.includes(k);
    }));
}
function omit(obj, keys) {
    return Object.fromEntries(Object.entries(obj).filter((param)=>{
        let [k] = param;
        return !keys.includes(k);
    }));
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/maps.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DependenciesMap",
    ()=>DependenciesMap,
    "MaybeWeakMap",
    ()=>MaybeWeakMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/results.js [app-client] (ecmascript)");
;
;
class MaybeWeakMap {
    _isAllowedInWeakMap(key) {
        return typeof key === "object" && key !== null || typeof key === "symbol" && Symbol.keyFor(key) === undefined;
    }
    get(key) {
        if (this._isAllowedInWeakMap(key)) {
            return this._weakMap.get(key);
        } else {
            return this._primitiveMap.get(key);
        }
    }
    set(key, value) {
        if (this._isAllowedInWeakMap(key)) {
            this._weakMap.set(key, value);
        } else {
            this._primitiveMap.set(key, value);
        }
        return this;
    }
    delete(key) {
        if (this._isAllowedInWeakMap(key)) {
            return this._weakMap.delete(key);
        } else {
            return this._primitiveMap.delete(key);
        }
    }
    has(key) {
        if (this._isAllowedInWeakMap(key)) {
            return this._weakMap.has(key);
        } else {
            return this._primitiveMap.has(key);
        }
    }
    constructor(entries){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_primitiveMap", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_weakMap", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Symbol.toStringTag, "MaybeWeakMap");
        const entriesArray = [
            ...entries !== null && entries !== void 0 ? entries : []
        ];
        this._primitiveMap = new Map(entriesArray.filter((e)=>!this._isAllowedInWeakMap(e[0])));
        this._weakMap = new WeakMap(entriesArray.filter((e)=>this._isAllowedInWeakMap(e[0])));
    }
}
class DependenciesMap {
    _valueToResult(inner) {
        if (inner.hasValue) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(inner.value);
        } else {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(undefined);
        }
    }
    _unwrapFromInner(dependencies, inner) {
        if (dependencies.length === 0) {
            return this._valueToResult(inner);
        } else {
            const [key, ...rest] = dependencies;
            const newInner = inner.map.get(key);
            if (!newInner) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(undefined);
            }
            return this._unwrapFromInner(rest, newInner);
        }
    }
    _setInInner(dependencies, value, inner) {
        if (dependencies.length === 0) {
            const res = this._valueToResult(inner);
            if (value.status === "ok") {
                inner.hasValue = true;
                inner.value = value.data;
            } else {
                inner.hasValue = false;
                inner.value = undefined;
            }
            return res;
        } else {
            const [key, ...rest] = dependencies;
            let newInner = inner.map.get(key);
            if (!newInner) {
                inner.map.set(key, newInner = {
                    map: new MaybeWeakMap(),
                    hasValue: false,
                    value: undefined
                });
            }
            return this._setInInner(rest, value, newInner);
        }
    }
    get(dependencies) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].or(this._unwrapFromInner(dependencies, this._inner), undefined);
    }
    set(dependencies, value) {
        this._setInInner(dependencies, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].ok(value), this._inner);
        return this;
    }
    delete(dependencies) {
        return this._setInInner(dependencies, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$results$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Result"].error(undefined), this._inner).status === "ok";
    }
    has(dependencies) {
        return this._unwrapFromInner(dependencies, this._inner).status === "ok";
    }
    clear() {
        this._inner = {
            map: new MaybeWeakMap(),
            hasValue: false,
            value: undefined
        };
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_inner", {
            map: new MaybeWeakMap(),
            hasValue: false,
            value: undefined
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, Symbol.toStringTag, "DependenciesMap");
    }
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/caches.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AsyncCache",
    ()=>AsyncCache,
    "cacheFunction",
    ()=>cacheFunction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$maps$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/maps.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$objects$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/objects.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/promises.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$stores$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/stores.js [app-client] (ecmascript)");
;
;
;
;
;
function cacheFunction(f) {
    const dependenciesMap = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$maps$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DependenciesMap"]();
    return function() {
        for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
            args[_key] = arguments[_key];
        }
        if (dependenciesMap.has(args)) {
            return dependenciesMap.get(args);
        }
        const value = f(...args);
        dependenciesMap.set(args, value);
        return value;
    };
}
class AsyncCache {
    _createKeyed(functionName) {
        var _this = this;
        return function(key) {
            for(var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
                args[_key - 1] = arguments[_key];
            }
            const valueCache = _this.getValueCache(key);
            return valueCache[functionName].apply(valueCache, args);
        };
    }
    getValueCache(dependencies) {
        let cache = this._map.get(dependencies);
        if (!cache) {
            cache = new AsyncValueCache(async ()=>await this._fetcher(dependencies), {
                ...this._options,
                onSubscribe: this._options.onSubscribe ? (cb)=>this._options.onSubscribe(dependencies, cb) : undefined
            });
            this._map.set(dependencies, cache);
        }
        return cache;
    }
    constructor(_fetcher, _options = {}){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_fetcher", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_options", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_map", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$maps$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DependenciesMap"]());
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "isCacheAvailable", this._createKeyed("isCacheAvailable"));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "getIfCached", this._createKeyed("getIfCached"));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "getOrWait", this._createKeyed("getOrWait"));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "forceSetCachedValue", this._createKeyed("forceSetCachedValue"));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "forceSetCachedValueAsync", this._createKeyed("forceSetCachedValueAsync"));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "refresh", this._createKeyed("refresh"));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "invalidate", this._createKeyed("invalidate"));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "onChange", this._createKeyed("onChange"));
        this._fetcher = _fetcher;
        this._options = _options;
    // nothing here yet
    }
}
class AsyncValueCache {
    isCacheAvailable() {
        return this._store.isAvailable();
    }
    getIfCached() {
        return this._store.get();
    }
    getOrWait(cacheStrategy) {
        const cached = this.getIfCached();
        if (cacheStrategy === "read-write" && cached.status === "ok") {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolved"])(cached.data);
        }
        return this._refetch(cacheStrategy);
    }
    _set(value) {
        this._store.set(value);
    }
    _setAsync(value) {
        const promise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pending"])(value);
        this._pendingPromise = promise;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pending"])(this._store.setAsync(promise));
    }
    _refetch(cacheStrategy) {
        if (cacheStrategy === "read-write" && this._pendingPromise) {
            return this._pendingPromise;
        }
        const promise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pending"])(this._fetcher());
        if (cacheStrategy === "never") {
            return promise;
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pending"])(this._setAsync(promise).then(()=>promise));
    }
    forceSetCachedValue(value) {
        this._set(value);
    }
    forceSetCachedValueAsync(value) {
        return this._setAsync(value);
    }
    async refresh() {
        return await this.getOrWait("write-only");
    }
    async invalidate() {
        this._store.setUnavailable();
        this._pendingPromise = undefined;
        return await this.refresh();
    }
    onChange(callback) {
        const storeObj = this._store.onChange(callback);
        if (this._subscriptionsCount++ === 0 && this._options.onSubscribe) {
            const unsubscribe = this._options.onSubscribe(()=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runAsynchronously"])(this.refresh());
            });
            this._unsubscribers.push(unsubscribe);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runAsynchronously"])(this.refresh());
        let hasUnsubscribed = false;
        return {
            unsubscribe: ()=>{
                if (hasUnsubscribed) return;
                hasUnsubscribed = true;
                storeObj.unsubscribe();
                if (--this._subscriptionsCount === 0) {
                    for (const unsubscribe of this._unsubscribers){
                        unsubscribe();
                    }
                }
            }
        };
    }
    constructor(fetcher, _options = {}){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_options", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_store", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_pendingPromise", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_fetcher", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_rateLimitOptions", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_subscriptionsCount", 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "_unsubscribers", []);
        this._options = _options;
        this._store = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$stores$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AsyncStore"]();
        var _options_rateLimiter;
        this._rateLimitOptions = {
            concurrency: 1,
            throttleMs: 300,
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$objects$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["filterUndefined"])((_options_rateLimiter = _options.rateLimiter) !== null && _options_rateLimiter !== void 0 ? _options_rateLimiter : {})
        };
        this._fetcher = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$promises$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rateLimited"])(fetcher, {
            ...this._rateLimitOptions,
            batchCalls: true
        });
    }
}
}),
"[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/hooks/use-async-callback.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAsyncCallback",
    ()=>useAsyncCallback,
    "useAsyncCallbackWithLoggedError",
    ()=>useAsyncCallbackWithLoggedError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@stackframe/stack/node_modules/@stackframe/stack-shared/dist/utils/errors.js [app-client] (ecmascript)");
;
;
function useAsyncCallback(callback, deps) {
    const [error, setError] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(undefined);
    const [loadingCount, setLoadingCount] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(0);
    const cb = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useAsyncCallback.useCallback[cb]": async function() {
            for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
                args[_key] = arguments[_key];
            }
            setLoadingCount({
                "useAsyncCallback.useCallback[cb]": (c)=>c + 1
            }["useAsyncCallback.useCallback[cb]"]);
            try {
                return await callback(...args);
            } catch (e) {
                setError(e);
                throw e;
            } finally{
                setLoadingCount({
                    "useAsyncCallback.useCallback[cb]": (c)=>c - 1
                }["useAsyncCallback.useCallback[cb]"]);
            }
        }
    }["useAsyncCallback.useCallback[cb]"], deps);
    return [
        cb,
        loadingCount > 0,
        error
    ];
}
function useAsyncCallbackWithLoggedError(callback, deps) {
    const [newCallback, loading] = useAsyncCallback({
        "useAsyncCallbackWithLoggedError.useAsyncCallback": async function() {
            for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
                args[_key] = arguments[_key];
            }
            try {
                return await callback(...args);
            } catch (e) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$stackframe$2f$stack$2f$node_modules$2f40$stackframe$2f$stack$2d$shared$2f$dist$2f$utils$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["captureError"])("async-callback", e);
                throw e;
            }
        }
    }["useAsyncCallbackWithLoggedError.useAsyncCallback"], deps);
    return [
        newCallback,
        loading
    ];
}
}),
]);

//# sourceMappingURL=51da6_%40stackframe_stack-shared_dist_b1d931a9._.js.map