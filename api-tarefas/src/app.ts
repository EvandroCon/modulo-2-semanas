import express from 'express'
import tarefasV2 from './routes/v2/tarefas.routes.js'
import categoriasV2 from './routes/v2/categorias.routes.js'
import { logger } from './middlewares/logger.js';
import { naoEncontrado, tratarErros } from './middlewares/erros.js';

const app = express()

// Middlewares
app.use(logger)

// v1 retirada: responde 410 Gone para qualquer método e caminho
// vem antes do express.json para que um corpo inválido também receba 410
app.use('/api/v1', (_, res) => {
    res.set('Deprecation', 'true')
    res.set('Sunset', 'Fri, 10 Dec 2027 23:59:59 GMT')
    res.set('Link', '</api/v2>; rel="successor-version"')
    res.status(410).json({ erro: 'A API v1 foi descontinuada. Use /api/v2' })
})

app.use(express.json())

app.use('/api/v2/tarefas', tarefasV2)
app.use('/api/v2/categorias', categoriasV2)
app.use(naoEncontrado)
app.use(tratarErros)


export default app