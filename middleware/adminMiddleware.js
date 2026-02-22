const adminOnly = (req, res, next) => {
  const adminKey = req.headers["x-admin-key"];

  if (adminKey !== "quickshow_admin_123") {
    return res.status(403).json({ message: "Admin access only" });
  }

  next();
};

module.exports = adminOnly;
