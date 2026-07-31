import express from 'express';
import { SavePasswords } from '../Controller/PassWord.js';
import Passwords from '../Modules/passwords.js';
const router = express.Router();

router.get("/", async (req, res) => {
    const passwords = await Passwords.find({ createdby: req.user.id });
    return res.json(passwords.map(item => ({ ...item.toObject(), id: item._id })));
});

router.post("/", SavePasswords);

router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { site, username, password } = req.body;
    if (!site || !username || !password) {
        return res.status(400).json({ error: "site, username and password are required" });
    }
    const updated = await Passwords.findOneAndUpdate(
        { _id: id, createdby: req.user.id },
        { Url: site, username, password },
        { new: true }
    );
    if (!updated) {
        return res.status(404).json({ error: "Password not found" });
    }
    return res.json({ success: true, password: { ...updated.toObject(), id: updated._id } });
});

router.delete("/", async (req, res) => {
    const { id } = req.body;
    if (!id) {
        return res.status(400).json({ error: "Password id is required" });
    }
    const result = await Passwords.deleteOne({ _id: id, createdby: req.user.id });
    if (result.deletedCount === 0) {
        return res.status(404).json({ error: "Password not found" });
    }
    return res.json({ success: true });
});

export default router;