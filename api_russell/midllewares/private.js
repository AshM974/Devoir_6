const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.SECRET_KEY;
if (!SECRET_KEY) {
  console.warn("⚠️ SECRET_KEY manquant dans .env");
}

exports.checkJWT = (req, res, next) => {
  let token = req.headers["x-access-token"] || req.headers["authorization"];

  if (typeof token === "string" && token.startsWith("Bearer ")) {
    token = token.slice(7);
  }

  if (!token) {
    return res.status(401).json({ message: "token_required" });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "token_no_valid" });
    }

    req.user = decoded.user || decoded; 
    req.decoded = decoded; 

    return next();
  });
};
