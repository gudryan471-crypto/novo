
import express from 'express'
import { sequelize } from './database.js'

const app = express()

app.use(express.json())

const PORT = 3000

async function iniciar() {
    try {
        await sequelize.authenticate()

        console.log('Conexão com MySQL realizada com sucesso!')

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`)
        })

    } catch (erro) {
        console.error('Erro ao conectar com MySQL:', erro.message)
    }
}

iniciar()
