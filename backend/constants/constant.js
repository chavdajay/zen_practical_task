const STATUS_CODE = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

const STATUS = {
  TRUE: true,
  FALSE: false,
};

const MESSAGES = {
  FOUND: (data = "Data") => `${data} fetched successfully`,
  CREATED: (data = "Data") => `${data} created successfully`,
  UPDATED: (data = "Data") => `${data} updated successfully`,
  DELETED: (data = "Data") => `${data} deleted successfully`,
  ERROR: "Something went wrong",
};

module.exports = {
  STATUS_CODE,
  STATUS,
  MESSAGES,
};
