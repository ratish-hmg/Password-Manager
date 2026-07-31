import Passwords from "../Modules/passwords.js"

async function SavePasswords(req,res) {
    const { site, username, password } = req.body;
    if (!site || !username || !password) {
        return res.status(400).json({ message: "site, username and password are required" });
    }
    const savedPassword = await Passwords.create({
       Url: site,
       username,
       password,
       createdby: req.user.id,
    });
    return res.status(201).json({ success: true, password: { ...savedPassword.toObject(), id: savedPassword._id } });
}

export {SavePasswords}