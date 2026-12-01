import { Request, Response,NextFunction } from "express";
import { Roles } from "../types/roles";


const auth = (...roles: Roles[])=>{
  return(req: Request, res: Response, next: NextFunction){



  }
}