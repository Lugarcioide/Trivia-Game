import jwt from "jsonwebtoken"

export function pedirToken(req, res, next) {
    const cabecera = req.headers.authorization

    if (!cabecera) {
        return res.status(401).json({
            mensaje: "You did not send the token"
        })
    }
    const token = cabecera.split(" ")[1]

    if (!token) {
        return res.status(401).json({
            mensaje: "The token is malformed. It has to be: Bearer <token>"
        })
    }
    try {
        const datos = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = datos

        next()

    } catch (error) {
        return res.status(401).json({
            mensaje: "The token is not valid or has expired"
        })
    }
}