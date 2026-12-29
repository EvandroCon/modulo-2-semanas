import type { Request, Response, NextFunction } from 'express'
import { AppError } from './erros.js'
import { garantirTituloValido } from './validarTitulo.js'

export function validarTarefa(req: Request, _res: Response, next: NextFunction){
    const titulo: unknown = req.body?.titulo
    if (typeof titulo !== 'string'){
        throw new AppError('título é obrigatório', 400)
    }
    garantirTituloValido(titulo)
    next()
}