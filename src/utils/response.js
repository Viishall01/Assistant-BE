// Standardized API response utility
const sendResponse = (
  res,
  statusCode,
  success,
  message,
  data = null,
  meta = null
) => {
  const response = {
    success,
    message,
  };

  if (data !== null) {
    response.data = data;
  }

  if (meta !== null) {
    response.meta = meta;
  }

  return res.status(statusCode).json(response);
};

// Success responses
const success = {
  ok: (res, message = "Success", data = null, meta = null) => {
    return sendResponse(res, 200, true, message, data, meta);
  },

  created: (
    res,
    message = "Created successfully",
    data = null,
    meta = null
  ) => {
    return sendResponse(res, 201, true, message, data, meta);
  },

  noContent: (res, message = "No content") => {
    return sendResponse(res, 204, true, message);
  },
};

// Error responses
const error = {
  badRequest: (res, message = "Bad request", data = null) => {
    return sendResponse(res, 400, false, message, data);
  },

  unauthorized: (res, message = "Unauthorized", data = null) => {
    return sendResponse(res, 401, false, message, data);
  },

  forbidden: (res, message = "Forbidden", data = null) => {
    return sendResponse(res, 403, false, message, data);
  },

  notFound: (res, message = "Not found", data = null) => {
    return sendResponse(res, 404, false, message, data);
  },

  conflict: (res, message = "Conflict", data = null) => {
    return sendResponse(res, 409, false, message, data);
  },

  unprocessableEntity: (res, message = "Unprocessable entity", data = null) => {
    return sendResponse(res, 422, false, message, data);
  },

  tooManyRequests: (res, message = "Too many requests", data = null) => {
    return sendResponse(res, 429, false, message, data);
  },

  internalServerError: (
    res,
    message = "Internal server error",
    data = null
  ) => {
    return sendResponse(res, 500, false, message, data);
  },
};

module.exports = {
  success,
  error,
  sendResponse,
};
