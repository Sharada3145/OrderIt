import jwt from "jsonwebtoken";

const getJwtToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

export default getJwtToken;
