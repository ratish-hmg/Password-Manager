import {getUser} from "../Service/auth.js";

async function CheckUserAuthentication(req,res,next){
    req.user = null;
    const TokenCookie = req.cookies?.token;
    if(!TokenCookie){
        return res.status(401).json({ error: "no user" });
    }
    const user = getUser(TokenCookie);
    if (!user) {
        return res.status(401).json({ error: "invalid token" });
    }
    req.user = user;
    next();
}

export {CheckUserAuthentication}