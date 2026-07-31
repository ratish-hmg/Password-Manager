import  jwt  from "jsonwebtoken";
const secret="P@$$wordu#123";

function setUser(user){
    return jwt.sign({
        id: user._id,
        email: user.email,
        username: user.UserName,
    }, secret);
}

function getUser(token){
    if(!token){
        return null;
    }
    try{
        return jwt.verify(token,secret);
    } catch {
        return null;
    }
}

export {setUser,getUser}