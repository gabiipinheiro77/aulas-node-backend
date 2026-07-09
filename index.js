import express from 'express'

const app = express()

//somar
app.get("/api/v1/somar", (req, res) => {
    const { num1, num2 } = req.query
    const resultado = Number(num1) + Number(num2)
    res.send({ message: resultado })
})
//sub
app.get("/api/v1/subtrair", (req, res) => {
    const { num1, num2 } = req.query
    const resultado = Number(num1) - Number(num2)
    res.send({ message: resultado })
})

//mult
app.get("/api/v1/multiplicar", (req, res) => {
    const { num1, num2 } = req.query
    const resultado = Number(num1) * Number(num2)
    res.send({ message: resultado })
})
//div
app.get("/api/v1/dividir", (req, res) => {
    const { num1, num2 } = req.query
    const resultado = Number(num1) / Number(num2)
    res.send({ message: resultado })
})
app.listen(3000, () => {
    console.log("Servidor ouvindo na porta 3000")
})