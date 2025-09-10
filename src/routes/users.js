import express, { request, response, Router } from "express";
import { checkSchema, validationResult, matchedData } from "express-validator";
import {
  createUserValidationSchema,
  loginValidationSchema,
} from "../utils/validationschemas.js";
import { user as User } from "../mongoose/schemas/user.js";
import { hashPassword } from "../utils/helpers.js";
import passport from "passport";
import "../strategies/localstrategy.js";
import requireLogin from "../utils/middlewares.js";
import { requireRole } from "../middleware/role.js";
import upload from "../utils/upload.js";

const router = Router();

// Update current logged-in user's profile (nickname, profileImage)
router.patch(
  "/api/user/me",
  requireLogin,
  upload.single("profileImage"),
  async (req, res) => {
    try {
      const updates = {};
      if (req.body.nickname) updates.nickname = req.body.nickname;
      if (req.file) updates.profileImage = `/uploads/${req.file.filename}`;
      if (Object.keys(updates).length === 0) {
        return res.status(400).send({ error: "No fields to update." });
      }
      const user = await User.findByIdAndUpdate(req.user._id, updates, {
        new: true,
      });
      if (!user) return res.status(404).send({ error: "User not found" });
      const { password, ...userWithoutPassword } = user.toObject();
      res.send({ user: userWithoutPassword, message: "Profile updated" });
    } catch (err) {
      res.status(500).send({ error: err.message || "Update failed" });
    }
  }
);

// Get current logged-in user
router.get("/api/user/me", (req, res) => {
  if (req.isAuthenticated && req.isAuthenticated() && req.user) {
    const { password, ...userWithoutPassword } = req.user.toObject();
    return res.send({ user: userWithoutPassword });
  } else {
    return res.status(401).send({ user: null });
  }
});

// Upload or update user profile image
router.post(
  "/api/user/profile/image",
  requireLogin,
  upload.single("profileImage"),
  async (request, response) => {
    try {
      if (!request.file) {
        return response.status(400).send({ message: "No image uploaded" });
      }
      // Update the logged-in user's profileImage field
      const user = await User.findByIdAndUpdate(
        request.user._id,
        { profileImage: `/uploads/${request.file.filename}` },
        { new: true }
      );
      if (!user)
        return response.status(404).send({ message: "User not found" });
      response.send({
        message: "Profile image updated",
        profileImage: user.profileImage,
      });
    } catch (error) {
      response.status(500).send(error);
    }
  }
);

router.post(
  "/api/user/register",
  checkSchema(createUserValidationSchema),
  async (request, response) => {
    const result = validationResult(request);

    if (!result.isEmpty()) {
      // Send first error message for frontend compatibility
      const firstError = result.array()[0]?.msg || "Invalid input";
      return response.status(400).send({ success: false, error: firstError });
    }

    const data = matchedData(request);
    data.password = hashPassword(data.password);
    // Only allow expected fields
    const allowedFields = [
      "username",
      "nickname",
      "password",
      "firstName",
      "lastName",
      "email",
      "phone",
      "location",
    ];
    const userData = {};
    for (const key of allowedFields) {
      if (data[key] !== undefined) userData[key] = data[key];
    }
    try {
      const user = new User(userData);
      await user.save();
      return response.status(201).send({ success: true, user });
    } catch (error) {
      // Handle duplicate key or other errors
      let errorMsg = error.message;
      if (error.code === 11000) {
        errorMsg = "Username or nickname already exists.";
      }
      return response.status(400).send({ success: false, error: errorMsg });
    }
  }
);

router.post(
  "/api/user/auth/login",
  checkSchema(loginValidationSchema),
  (request, response, next) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      const firstError = errors.array()[0]?.msg || "Invalid input";
      return response.status(400).send({ success: false, error: firstError });
    }
    passport.authenticate("local", (err, user, info) => {
      if (err) return next(err);
      if (!user)
        return response.status(400).send({
          success: false,
          error: info?.message || "Invalid credentials",
        });
      request.logIn(user, (err) => {
        if (err) return next(err);
        // Don't send password in response
        const { password, ...userWithoutPassword } = user.toObject();
        return response.send({
          success: true,
          message: "Logged in",
          user: userWithoutPassword,
        });
      });
    })(request, response, next);
  }
);
router.get("/api/user/auth/logout", (request, response) => {
  request.logout((error) => {
    if (error) return next(error);
    response.send({ message: "Logged out successfully" });
  });
});
router.get("/api/user/auth/check", (request, response) => {
  if (request.isAuthenticated()) {
    response.send({ message: "user is authenticated" });
  } else {
    response.status(401).send({ message: "user is not authenticated" });
  }
});

router.get(
  "/api/users",
  requireLogin,
  requireRole("admin"),
  async (request, response) => {
    try {
      {
        const users = await User.find({}, "-password");
        return response.send(users);
      }
    } catch (error) {
      return response.send(500).send(error);
    }
  }
);

router.get(
  "/api/users/:username",
  requireLogin,
  requireRole("admin"),
  async (request, response) => {
    try {
      const user = await User.findOne(
        { username: request.params.username },
        "-password"
      );
      if (!user)
        return response.status(404).send({ message: "user not found" });
      response.send(user);
    } catch (error) {
      res.status(500).send({ message: "Error fetching user", error });
    }
  }
);

router.delete(
  "/api/users/:username",
  requireLogin,
  requireRole("admin"),
  async (request, response) => {
    try {
      const deletedUser = await User.findOneAndDelete({
        username: request.params.username,
      });
      if (!deletedUser)
        return response.status(404).send({ message: "user not found" });
      response.send({ message: "user deleted successfully" });
    } catch (error) {
      response.status(500).send({ message: "Error deleting user", error });
    }
  }
);

export default router;
