function Contato() {

  return (
    <div>
        <h1>Contato</h1>
        <div className="bloco-contato">
            
            <div className="bloco-equipe">
        <h2 className="empresa-nm">Honests:</h2>
        
        <img className="equipe" src="https://www.edusense.com.br/wp-content/uploads/2024/11/reuniao-de-equipe.webp" alt="" />
            </div>


            <div className="bloco-info">
        <h2>Descrição:</h2>
            <p>Estamos aqui para ajudar as futuras gerações no ramo de teconologia, com o objetivo de buscar mais eficiência e avanços
            na área de desenvolvimento web.
            </p>
            <p className="paragrafo">Entre em contato conosco:</p>
            <ul>
                <li>Email: honest@corp.com</li>
                <li>Telefone: (99)43515-3243</li>
                <li>Endereço: Jardim Honrado</li>
            </ul>

            </div>

        </div>
    </div>
  )


}

export default Contato;