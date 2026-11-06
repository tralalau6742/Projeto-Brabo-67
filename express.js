const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send('Envie os parâmetros n1 e n2 para as rotas /soma, /subtracao, /multiplicacao ou /divisao')
})

app.get('/soma', (req, res) => {
    const resultado = parseFloat(req.query.n1) + parseFloat(req.query.n2)
    res.send({ conta: isNaN(resultado) ? "Valores inválidos." : `${req.query.n1} + ${req.query.n2} = ${resultado}` })
})

app.get('/subtracao', (req, res) => {
    const resultado = parseFloat(req.query.n1) - parseFloat(req.query.n2)
    res.send({ conta: isNaN(resultado) ? "Valores inválidos." : `${req.query.n1} - ${req.query.n2} = ${resultado}` })
})

app.get('/multiplicacao', (req, res) => {
    const resultado = parseFloat(req.query.n1) * parseFloat(req.query.n2)
    res.send({ conta: isNaN(resultado) ? "Valores inválidos." : `${req.query.n1} * ${req.query.n2} = ${resultado}` })
})

app.get('/divisao', (req, res) => {
    const dividendo = parseFloat(req.query.n1)
    const divisor = parseFloat(req.query.n2)

    if (isNaN(dividendo) || isNaN(divisor)) return res.send({ conta: "Valores inválidos." })
    if (divisor === 0) return res.send({ conta: "Não é possível dividir por zero." })

    res.send({ conta: `${dividendo} / ${divisor} = ${dividendo / divisor}` })
})

app.listen(8080)
