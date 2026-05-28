import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
    //Pegar o header Authorization
    const autHeader = req.headers['authorization'];

    //Extrair o token
    const token = autHeader && autHeader.split(' ')[1];// Bearer asfufhsofewoiuhoiu...

    //Verifica se o token não foi passado....
    if (!token) {
        return res.status(401).json({erro: 'Token não fornecido'})
    }

    //Verifica se o token é válido
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next();
    } catch (err) {
        return res.status(401).json({erro: 'Token inválido ou expirado'});
    }
}