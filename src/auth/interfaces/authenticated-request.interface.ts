import { CurrentUser } from "./current-user.interface.js";
import { Request } from "express";


export interface AuthenticatedRequest extends Request{
    user?:CurrentUser;
    token?:string;
}