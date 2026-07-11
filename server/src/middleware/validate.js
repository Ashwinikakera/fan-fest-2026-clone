export function validate(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const message = result.error.issues.map((issue) => issue.message).join(", ");
      const error = new Error(message);
      error.statusCode = 400;
      return next(error);
    }
    req.body = result.data;
    return next();
  };
}
