import ServiceCachorro from '../service/cachorro.js'

class ControllerCachorro {
///////////////////////////////////////////////////////////    
    //recebimento e saida das informações
    Buscar(req, res) {
        try {
            const cachorros = ServiceCachorro.Buscar()
            res.send({ mensagem: cachorros })
        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }
    }
////////////////////////////////////////////////////////
    Detalhe(req, res) {
        try {
            const id = req.params.id

            const carro = ServiceCachorro.Detalhe(id)

            res.send({ mensagem: carro })

        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }
    }

//////////////////////////////////////////////////////
    Criar(req, res) {
        try {
            const { id, raca, idade } = req.body

            ServiceCachorro.Criar(id, raca, idade)

            res.send({ menssagem: "Cadastro feito" })

        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }
    }
/////////////////////////////////////////////////////
    Alterar(req, res) {
        try {

        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }
    }
/////////////////////////////////////////////////////
    Deletar(req, res) {
        try {
            const id = req.body.id

            ServiceCachorro.Deletar(id)

            res.send({ menssagem: "deletado" })

        } catch (error) {
            res.status(500).send({
                mensagem: error.message
            })
        }
    }
//////////////////////////////////////////////////////
}
export default new ControllerCachorro()