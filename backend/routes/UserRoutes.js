import { Router } from "express";
import { getAllUser , createUser, login, auth, updateUserRole} from "../controller/UserController.js";
import authmiddle from "../middleware/authmiddle.js";
export default Router()
.get('/',getAllUser)
.post('/',createUser)
.post("/login",login)
.get('/auth',authmiddle,auth);
