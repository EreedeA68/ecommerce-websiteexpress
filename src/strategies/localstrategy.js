import passport from "passport";
import { Strategy } from "passport-local";
import { user as User } from "../mongoose/schemas/user.js";
import { comparePassword } from "../utils/helpers.js";

passport.serializeUser((user, done) => {
  //console.log("inside the serilizer");

  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  //console.log("inside the deserializer");
  //console.log(id);
  const user = await User.findById(id);
  if (!user) return done(new Error("user not found"));
  done(null, user);
});

export default passport.use(
  new Strategy(async (username, password, done) => {
    try {
      const user = await User.findOne({ username });
      if (!user) throw new Error("user not found");
      if (!comparePassword(password, user.password))
        throw new Error("bad credentials");
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  })
);
