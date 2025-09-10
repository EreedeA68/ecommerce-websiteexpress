// Centralized validation schemas for user, login, product creation, and product update

export const createUserValidationSchema = {
  username: {
    isLength: {
      options: { min: 3, max: 32 },
      errorMessage: "username should be between 3 and 32 characters",
    },
    notEmpty: { errorMessage: "username must not be empty" },
    isString: { errorMessage: "username must be a string" },
  },
  nickname: {
    isLength: {
      options: { min: 3, max: 32 },
      errorMessage: "nickname should be between 3 and 32 characters",
    },
    notEmpty: { errorMessage: "nickname must not be empty" },
    isString: { errorMessage: "nickname must be a string" },
  },
  password: {
    notEmpty: true,
  },
  phone: {
    notEmpty: { errorMessage: "Phone number is required" },
    isString: { errorMessage: "Phone number must be a string" },
  },
  "location.city": {
    notEmpty: { errorMessage: "City is required" },
    isString: { errorMessage: "City must be a string" },
  },
  "location.region": {
    notEmpty: { errorMessage: "Region is required" },
    isString: { errorMessage: "Region must be a string" },
  },
  "location.address": {
    optional: true,
    isString: { errorMessage: "Address must be a string" },
  },
};

export const loginValidationSchema = {
  username: {
    isLength: {
      options: { min: 3, max: 32 },
      errorMessage: "username should be between 3 and 32 characters",
    },
    notEmpty: { errorMessage: "username must not be empty" },
    isString: { errorMessage: "username must be a string" },
  },
  password: {
    notEmpty: true,
  },
};

export const productValidationSchema = {
  title: {
    isLength: {
      options: { min: 3, max: 100 },
      errorMessage: "Product title should be between 3 and 100 characters",
    },
    notEmpty: { errorMessage: "Product title must not be empty" },
    isString: { errorMessage: "Product title must be a string" },
  },
  slug: {
    isLength: {
      options: { min: 3, max: 100 },
      errorMessage: "Slug should be between 3 and 100 characters",
    },
    notEmpty: { errorMessage: "Slug must not be empty" },
    isString: { errorMessage: "Slug must be a string" },
  },
  description: {
    isLength: {
      options: { min: 10, max: 2000 },
      errorMessage:
        "Product description should be between 10 and 2000 characters",
    },
    notEmpty: { errorMessage: "Product description must not be empty" },
    isString: { errorMessage: "Product description must be a string" },
  },
  price: {
    isFloat: {
      options: { min: 0 },
      errorMessage: "Product price must be a positive number",
    },
    notEmpty: { errorMessage: "Product price must not be empty" },
  },
  priceNegotiable: {
    isBoolean: { errorMessage: "Price negotiable must be a boolean" },
  },
  condition: {
    isIn: {
      options: [["new", "like-new", "good", "fair", "poor"]],
      errorMessage: "Condition must be one of: new, like-new, good, fair, poor",
    },
    notEmpty: { errorMessage: "Product condition must not be empty" },
  },
  "location.city": {
    notEmpty: { errorMessage: "City must not be empty" },
    isString: { errorMessage: "City must be a string" },
  },
  "location.region": {
    notEmpty: { errorMessage: "Region must not be empty" },
    isString: { errorMessage: "Region must be a string" },
  },
  "location.address": {
    notEmpty: { errorMessage: "Address must not be empty" },
    isString: { errorMessage: "Address must be a string" },
  },
  "contactInfo.phone": {
    notEmpty: { errorMessage: "Phone number must not be empty" },
    isString: { errorMessage: "Phone number must be a string" },
  },
  "contactInfo.email": {
    optional: true,
    isEmail: { errorMessage: "Email must be a valid email address" },
  },
  "contactInfo.whatsapp": {
    optional: true,
    isString: { errorMessage: "WhatsApp number must be a string" },
  },
  "contactInfo.preferredContact": {
    isIn: {
      options: [["phone", "email", "whatsapp"]],
      errorMessage: "Preferred contact must be one of: phone, email, whatsapp",
    },
  },
  category: {
    notEmpty: { errorMessage: "Product category must not be empty" },
    isString: { errorMessage: "Product category must be a string" },
  },
  subcategory: {
    notEmpty: { errorMessage: "Product subcategory must not be empty" },
    isString: { errorMessage: "Product subcategory must be a string" },
  },
  tags: {
    optional: true,
    isArray: { errorMessage: "Tags must be an array" },
  },
};

export const updateProductValidationSchema = {
  name: {
    optional: true,
    isLength: {
      options: { min: 3, max: 100 },
      errorMessage: "Product name should be between 3 and 100 characters",
    },
    isString: { errorMessage: "Product name must be a string" },
  },
  slug: {
    optional: true,
    isLength: {
      options: { min: 3, max: 100 },
      errorMessage: "Slug should be between 3 and 100 characters",
    },
    isString: { errorMessage: "Slug must be a string" },
  },
  description: {
    optional: true,
    isLength: {
      options: { min: 10, max: 1000 },
      errorMessage:
        "Product description should be between 10 and 1000 characters",
    },
    isString: { errorMessage: "Product description must be a string" },
  },
  price: {
    optional: true,
    isFloat: {
      options: { min: 0 },
      errorMessage: "Product price must be a positive number",
    },
  },
  images: {
    optional: true,
    isArray: { errorMessage: "Images must be an array" },
  },
  category: {
    optional: true,
    isString: { errorMessage: "Product category must be a string" },
  },
  stock: {
    optional: true,
    isInt: {
      options: { min: 0 },
      errorMessage: "Product stock must be a non-negative integer",
    },
  },
};
