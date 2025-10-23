const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const User = require("../models/User");

const register = async function (req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }
    const userexist = await User.findOne({ username });
    if (userexist) {
      return res.status(400).json({ error: "username is already taken" });
    }
    const passwordhashes = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: passwordhashes });
    await newUser.save();
    res.status(201).json( { username : newUser.username   });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const login = async function (req, res) {
  try {
    console.log(req.body);
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json("user doesnt exist");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return res.status(401).json("password incorrect");
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

      res.json({
     
      token,
      user: {
        _id: user._id,
        username: user.username,
        role : user.role
      },})
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { login, register };
