import { AppError } from './erros.js'

const TAMANHO_MAXIMO = 120

export function garantirTituloValido(titulo: string): void{
    const tratado = titulo.trim()

    if (tratado === ''){
        throw new AppError('título é obrigatório', 400)
    }

    if (tratado.length > TAMANHO_MAXIMO){
        throw new AppError(`título deve ter no máximo ${TAMANHO_MAXIMO} caracteres`, 400)
    }
}