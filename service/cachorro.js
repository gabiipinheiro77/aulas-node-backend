import cachorro from '../controller/cachorro.js'
import RepositoryCachorro from '../repository/cachorro.js'
class ServiceCachorro {
//////////////////////////////////////////////////////////////////
    //core- regra de negócio
    Buscar() {
        return RepositoryCachorro
    }
/////////////////////////////////////////////////////////////////
    Detalhe(id) {
        if (!id) {
            throw new Error("Favor informar o ID")
        }
        const cachorro = RepositoryCachorro.find(it => id === id)

        if (!cachorro) {
            throw new Error(`ID do ${id} carro não encontrado`)
        }

        return cachorro
    }
////////////////////////////////////////////////////////////////
    Criar(id, raca, idade) {
         if (!id || !raca || !idade) {
                throw new Error("Informe todos os dados")
                return
            }
            RepositoryCachorro.push({ id, raca, idade })

            return { id, raca, idade }
     }
////////////////////////////////////////////////////////////////
    Alterar() {

    }
////////////////////////////////////////////////////////////////
    Deletar(id) { 
        if (!id) {
            throw new Error("Favor informar o ID")
        }
        RepositoryCachorro.splice(it => id === id, 1)
        
        return id
    }
///////////////////////////////////////////////////////////////
}
export default new ServiceCachorro()
