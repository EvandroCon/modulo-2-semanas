import type { Request, Response, NextFunction } from 'express'
import { AppError } from './erros.js'
import { garantirTituloValido } from './validarTitulo.js'

export function validarAtualizacao(req: Request, _res: Response, next: NextFunction){
    const { titulo, concluida, categoriaId } = req.body ?? {}

    if (titulo !== undefined && typeof titulo !== 'string'){
        throw new AppError('titulo deve ser um texto', 400)
    }

    if (titulo !== undefined){
        garantirTituloValido(titulo)
    }

    if (concluida !== undefined && typeof concluida !== 'boolean'){
        throw new AppError('concluida deve ser true ou false', 400)
    }

    const categoriaValida = categoriaId === undefined || categoriaId === null
        || (Number.isInteger(categoriaId) && categoriaId > 0)
    if (!categoriaValida){
        throw new AppError('categoriaId deve ser um número inteiro positivo ou null', 400)
    }

    next()
}