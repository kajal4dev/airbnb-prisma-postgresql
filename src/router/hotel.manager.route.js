import {Router} from "express";
import {createHotels} from "../controller/hotelManager/hotel/createHotels.controller.js";
import {deleteHotel} from "../controller/hotelManager/hotel/deleteHotel.controller.js";
import {getHotels, getHotelById} from "../controller/hotelManager/hotel/getHotels.controller.js";
import {updateHotelById,updateHotelDetailsById} from "../controller/hotelManager/hotel/updateHotel.controller.js";
import {patchHotelSchema} from "../validations/hotelManager/hotel/patchHotel.validation.js";
import {createHotelSchema} from "../validations/hotelManager/hotel/createHotel.validation.js";
import {putHotelSchema} from "../validations/hotelManager/hotel/putHotel.validation.js";
import {createRoomSchema} from "../validations/hotelManager/room/createRoom.validation.js";
import {getRoomsById} from "../controller/hotelManager/room/getRoomsById.controller.js";
import {deleteRoomById} from "../controller/hotelManager/room/deleteRoomById.controller.js";
import {createRoom} from "../controller/hotelManager/room/createRoom.controller.js";
import {updateRoomById} from "../controller/hotelManager/room/updateRoom.controller.js"
import {updateRoomByIdSchema} from "../validations/hotelManager/room/updateRoom.validation.js";
// import {updateRoomParamsSchema} from "../validations/hotelManager/room/roomParams.validation.js";
import {hotelIdRequestParam} from "../validations/hotelManager/hotel/hotelIdRequestParam.validation.js";
import {roomRequestParams} from "../validations/hotelManager/room/roomRequestParams.validation.js";

import {validateRequestParams} from "../middleware/validateRequestParams.js";
import {validate} from "../middleware/validate.js";
// import {validateRoomParams} from "../middleware/validateRoomParams.js";
import authentication from "../middleware/authentication.js";
import {authorization} from "../middleware/authorization.js";
const router = Router();

router.post("/",authentication,authorization("admin"),validate(createHotelSchema),createHotels);
router.get("/",authentication,authorization("admin"),getHotels);
router.get("/:hotelId",authentication,authorization("admin"),getHotelById);
router.patch("/:hotelId",authentication,authorization("admin"),validateRequestParams(hotelIdRequestParam),validate(patchHotelSchema),updateHotelById);
router.put("/:hotelId",authentication,authorization("admin"),validateRequestParams(hotelIdRequestParam),validate(putHotelSchema),updateHotelDetailsById);
router.delete("/:hotelId",authentication,authorization("admin"),validateRequestParams(hotelIdRequestParam),deleteHotel);

router.post("/:hotelId/rooms",authentication,authorization("admin"),validateRequestParams(hotelIdRequestParam),validate(createRoomSchema),createRoom);
router.get("/:hotelId/rooms/:roomId",authentication,authorization("admin"),validateRequestParams(roomRequestParams),getRoomsById);
router.delete("/:hotelId/rooms/:roomId",authentication,authorization("admin"),validateRequestParams(roomRequestParams),deleteRoomById);
router.put("/:hotelId/rooms/:roomId",authentication,authorization("admin"),validateRequestParams(roomRequestParams),validate(updateRoomByIdSchema),updateRoomById);


export default router;