import { getUserProfile } from "./user.service.js";
import ApiResponse from "../../utils/ApiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await getUserProfile(req.user._id);

  res
    .status(200)
    .json(new ApiResponse(200, user, "Profile fetched successfully"));
});
