const bcrypt = require("bcryptjs");

const users = require("../data/users");

const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/generateToken");

const login = async (req, res) => {
  const { email, password } = req.body;

  const users = require("../data/users");
  const user = users.find((item) => item.email === email);

  if (!user) {
    return res.status(401).json({
      message: "Invalid user!",
    });
  }

  const matchedUser = await bcrypt.compare(password, user.password);

  if (!matchedUser) {
    return res.status(401).json({
      message: "Invalid password!",
    });
  }

  const accessToken = generateAccessToken(user);
  console.log("ACCESS_TOKEN: ", accessToken);

  const refreshToken = generateRefreshToken(user);

  res.cookie("refreshtoken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.status(200).json({
    accessToken: accessToken,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  });
};

module.exports = { login };
