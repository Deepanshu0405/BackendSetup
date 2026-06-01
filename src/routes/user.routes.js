import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { loginUser } from "../controllers/user.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { logoutUser } from "../controllers/user.controller.js";
import { refreshAccessToken } from "../controllers/user.controller.js";
import { changeCurrentPassword } from "../controllers/user.controller.js";
import { getUserChannelProfile } from "../controllers/user.controller.js";
import { getWatchHistory } from "../controllers/user.controller.js";
import { updateAccountDetails } from "../controllers/user.controller.js";
import { updateUsercoverImage } from "../controllers/user.controller.js";
import { updateUserAvatar } from "../controllers/user.controller.js";

const router = Router()

router.route("/register").post(
  upload.fields([
    {
      name:"avatar",
      maxCount: 1
    },
    {
      name:"coverImage",
      maxCount: 1
    }
  ]),
  registerUser
);

router.route('/login').post(loginUser)

// secured route - only accessible with access token
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/change-password").post(verifyJWT, changeCurrentPassword)
router.route("/channel/:username").get(getUserChannelProfile)
router.route("/watch-history").get(verifyJWT, getWatchHistory)
router.route("/update-account").patch(verifyJWT, updateAccountDetails)
router.route("/cover-image").patch(verifyJWT,upload.single("coverImage"), updateUsercoverImage)
router.route("/avatar").patch(verifyJWT, upload.single("avatar"), updateUserAvatar)
router.route("/change-password").get(verifyJWT, changeCurrentPassword)



export default router;