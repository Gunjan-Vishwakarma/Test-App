const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid Email Id" });
    }

    res.status(200).json({ message: "Login Successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong !", error });
  }
};

const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //Check if the user already exist
    const ExistUser = await User.findOne({ email });
    if (ExistUser) {
      return res.status(400).json({ message: "User Alreaady exist" });
    }

    // Password  Hash to Encrypt the user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // if (!name || !email || !password) {
    //   res.send("All fields are required!");
    // }

    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({ message: "User Registered Successfully", user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong !", error: error.message });
  }
};

module.exports = { Login, Register };
