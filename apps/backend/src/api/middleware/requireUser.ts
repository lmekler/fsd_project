import type { RequestHandler } from "express"; 
import { getAuth } from "@clerk/express";
import { errorResponse } from "../models/responseModel";

export const requireUser: RequestHandler = ( 
  req, 
  res, 
  next 
) => { 
  const auth = getAuth(req); 

  if (!auth.isAuthenticated) { 
    res.status(401).json(
      errorResponse("You must be logged in.", "UNAUTHORIZED")
    ); 
    
    return; 
  } 

  next(); 
}; 
