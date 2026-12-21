import { registerUser } from "./auth.service";
import loginUser from "./auth.service";
import asyncHandler from "../../utils/asyncHandler";
import ApiResponse from "../../utils/ApiResponse";

export const register = asyncHandler(async (req, res) => {
  const userData = req.body;
  const newUser = await registerUser(userData);

  res
    .status(201)
    .json(new ApiResponse(201, "User registered successfully", newUser));
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const loginResult = await loginUser(email, password);

  res
    .status(200)
    .json(new ApiResponse(200, "User logged in successfully", loginResult));
});
