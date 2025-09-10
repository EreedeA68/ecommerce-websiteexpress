import express from "express";
import session from "express-session";
import userroutes from "./routes/users.js";
import mongoose from "mongoose";
import productroutes from "./routes/products.js";
import reviewSnippetRoutes from "./routes/reviews-snippet.js";
import passport from "passport";
import MongoStore from "connect-mongo";

const mongoUrl = "mongodb://localhost/expresscommerce";
const app = express();
// Serve static files from the public directory
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../public")));
// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use(express.json());
app.use(
  session({
    secret: "abdu the coder",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl,
      collectionName: "sessions",
    }),
    cookie: {
      maxAge: 60000 * 60 * 60 * 24,
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use("/", userroutes);
app.use("/", productroutes);
app.use("/", reviewSnippetRoutes);
mongoose
  .connect("mongodb://localhost/expresscommerce")
  .then(() => {
    console.log("connected to the database ");
  })
  .catch((err) => {
    console.log(err);
  });

const port = 3000;
app.listen(port, () => {
  console.log("server running on port 3000");
});
