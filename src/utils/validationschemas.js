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
  firstName: {
    optional: true,
    isString: { errorMessage: "First name must be a string" },
    isLength: {
      options: { min: 1, max: 50 },
      errorMessage: "First name should be between 1 and 50 characters",
    },
  },
  lastName: {
    optional: true,
    isString: { errorMessage: "Last name must be a string" },
    isLength: {
      options: { min: 1, max: 50 },
      errorMessage: "Last name should be between 1 and 50 characters",
    },
  },
  email: {
    optional: true,
    isEmail: { errorMessage: "Invalid email address" },
    isLength: {
      options: { min: 3, max: 100 },
      errorMessage: "Email should be between 3 and 100 characters",
    },
  },
  phone: {
    optional: true,
    isString: { errorMessage: "Phone must be a string" },
    isLength: {
      options: { min: 3, max: 20 },
      errorMessage: "Phone should be between 3 and 20 characters",
    },
  },
  location: {
    optional: true,
    isString: { errorMessage: "Location must be a string" },
    isLength: {
      options: { min: 1, max: 100 },
      errorMessage: "Location should be between 1 and 100 characters",
    },
  },
};

// Login validation schema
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

// Product creation validation schema
export const productValidationSchema = {
  name: {
    isLength: {
      options: { min: 3, max: 100 },
      errorMessage: "Product name should be between 3 and 100 characters",
    },
    notEmpty: { errorMessage: "Product name must not be empty" },
    isString: { errorMessage: "Product name must be a string" },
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
      options: { min: 10, max: 1000 },
      errorMessage:
        "Product description should be between 10 and 1000 characters",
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
  // images are handled by multer, not validated here
  category: {
    notEmpty: { errorMessage: "Product category must not be empty" },
    isString: { errorMessage: "Product category must be a string" },
  },
  stock: {
    isInt: {
      options: { min: 0 },
      errorMessage: "Product stock must be a non-negative integer",
    },
    notEmpty: { errorMessage: "Product stock must not be empty" },
  },
};

// Product update validation schema (all fields optional)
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
