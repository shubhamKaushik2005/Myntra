import { Router } from "express";
import {get,getData,post,put,del} from "../controller/Product.js";

export default Router()
.get('/',get)
.get('/data/:id',getData)
.post('/',post)
.put("/data/:id",put)
.delete('/data/:id',del);
