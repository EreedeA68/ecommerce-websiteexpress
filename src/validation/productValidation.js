// Product validation schema for express-validator
// Only validates main product fields for precision and minimal errors

const productValidationSchema = {
  name: {
    in: ["body"],
    isString: true,
    trim: true,
    notEmpty: {
      errorMessage: "Product name is required",
    },
  },
  slug: {
    in: ["body"],
    isString: true,
    trim: true,
    notEmpty: {
      errorMessage: "Product slug is required",
    },
  },
  description: {
    in: ["body"],
    isString: true,
    notEmpty: {
      errorMessage: "Product description is required",
    },
  },
  price: {
    in: ["body"],
    isFloat: { options: { min: 0 } },
    notEmpty: {
      errorMessage: "Product price is required",
    },
    toFloat: true,
  },
  category: {
    in: ["body"],
    isString: true,
    notEmpty: {
      errorMessage: "Product category is required",
    },
  },
  stock: {
    in: ["body"],
    isInt: { options: { min: 0 } },
    notEmpty: {
      errorMessage: "Product stock is required",
    },
    toInt: true,
  },
};

export default productValidationSchema;
