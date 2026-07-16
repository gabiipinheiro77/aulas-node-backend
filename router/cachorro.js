import express from 'express'

const router = express.Router()

router.post("/somar",(req, res) => {
const { num1, num2 } = req.query
const resultado = Number(num1) + Number(num2)

res.send({ message: resultado }) 
})

export default router