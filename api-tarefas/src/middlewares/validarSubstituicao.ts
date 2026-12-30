import type { Request, Response, NextFunction } from 'express'
import { AppError } from './erros.js'
import { garantirTituloValido } from './validarTitulo.js'

export function validarSubstituicao(req: Request, _res: Response, next: NextFunction){
    const { titulo, concluida, categoriaId } = req.body ?? {}

    if (typeof titulo !== 'string'){
        throw new AppError('título é obrigatório', 400)
    }
    garantirTituloValido(titulo)

    if (typeof concluida !== 'boolean'){
        throw new AppError('concluida é obrigatória e deve ser true ou false', 400)
    }

    const categoriaValida = categoriaId === undefined || categoriaId === null
        || (Number.isInteger(categoriaId) && categoriaId > 0)
    if (!categoriaValida){
        throw new AppError('categoriaId deve ser um número inteiro positivo ou null', 400)
    }

    next()
}