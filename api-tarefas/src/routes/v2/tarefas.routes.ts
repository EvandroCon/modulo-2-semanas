import { Router } from 'express'
import { tarefaController } from '../../container.js'
import { validarTarefa } from '../../middlewares/validarTarefa.js'
import { validarAtualizacao } from '../../middlewares/validarAtualizacao.js'
import { validarSubstituicao } from '../../middlewares/validarSubstituicao.js'

const router = Router()

router.get('/', tarefaController.listar)
router.get('/:id', tarefaController.buscarPorId)
router.post('/', validarTarefa, tarefaController.criar)
router.patch('/:id', validarAtualizacao, tarefaController.atualizar)
router.delete('/:id', tarefaController.remover)
router.put('/:id', validarSubstituicao, tarefaController.substituir)

export default router