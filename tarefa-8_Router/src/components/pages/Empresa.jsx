function Empresa() {
  return (
    <div className="container">

      <h1>Empresa: Honests</h1>
      <h2 className="subtitulo">Membros da equipe:</h2>

        <div className="grupo">
      <div className="membros">
      <img className="foto-equipe" src="https://fortune.com/img-assets/wp-content/uploads/2025/11/GettyImages-2217854100.jpg?w=1440&q=90" alt="" />
        <div className="carac">
            <p>Nome: Elon Mush</p>
            <p>Cargo: Estágiario auxiliar de equipe</p>
            <p>Salário: R$30,01</p>
            
        </div>
      </div>

      <div className="membros">
      <img className="foto-equipe" src="https://rollingstone.com.br/wp-content/uploads/legacy/2012/img-1007726-christian-bale.jpg" alt="" />
        <div className="carac">
            <p>Nome: Bruce Wayne</p>
            <p>Cargo: Faxineiro</p>
            <p>Salário: R$25,45</p>
            
        </div>
      </div>

      <div className="membros">
      <img className="foto-equipe" src="https://editorialtelevisa.brightspotcdn.com/dims4/default/c2f43d3/2147483647/strip/true/crop/429x572+0+74/resize/750x1000!/quality/90/?url=https://k2-prod-editorial-televisa.s3.us-east-1.amazonaws.com/brightspot/wp-content/uploads/2017/04/GettyImages-2657649.jpg" alt="" />
        <div className="carac">
            <p>Nome: Roberto</p>
            <p>Cargo: Lider chefe</p>
            <p>Salário: R$74,43</p>
            
        </div>
      </div>

      </div>



    </div>
  )
}

export default Empresa;