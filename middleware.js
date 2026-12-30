module.exports.isLoggedIn = (req, res, next) => {
    console.log(req.user);
  if (!req.isAuthenticated()) {
    req.flash("error", "you must login to create new listing!");
    return res.redirect("/login");
  }
  next();
};
