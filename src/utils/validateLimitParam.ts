const validateLimitParam = (limit: string | string[] | undefined) => {
  const isString = typeof limit === "string";
  const isNumber = !isNaN(Number(limit));

  const validLimit = isString && isNumber ? Number(limit) : undefined;

  return validLimit;
};
export default validateLimitParam;
