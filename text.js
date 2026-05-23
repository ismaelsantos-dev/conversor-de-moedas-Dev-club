const mybutton = document.getElementById("converter");


const dolarValue = 5.01

const brlAndolar =()=>{

    const InputReais = document.getElementById("input").value

    const realValue = document.getElementById("real-value");
    realValue.innerHTML = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
    }).format(InputReais)


    const valorDolar = document.getElementById("dolar-value")

    valorDolar.innerHTML= new Intl.NumberFormat('en-us', {
  style: 'currency',
  currency: 'USD'
    }).format(InputReais / dolarValue);

}




const valueEuro = 5.87;





const brlParaEuro = () =>{
  


  // vamos pegar o valor que o usuario escolher no select //
  const valorUsuario = document.querySelector(".menu-suspenso").value

  // tanbem pegaremos o valor do input //
   const inputValor = document.querySelector("#input").value


  // pegarei a imagem da bandeira do dolar para mudar para a frança que é o euro //

     const bandeiraDoUsa = document.querySelector(".bnbs");

     bandeiraDoUsa.style.width = "128px";

    // agora pegaremos o paragrafo para colocar o valor do euro e o numero em parsefloat //
    const paragrafoEuro =document.querySelector("#dolar-value");


    // usaremos o if e else para mudar de o valor do menu suspensov //
    
     if(valorUsuario === "Euro"){
      // trocando de bandeira do usa para frança //

      bandeiraDoUsa.src = "img.teste/france.png"
       // agora pegaremos o valor do input e dividiremos para o valor do euro //

      const valorFormatado = inputValor / valueEuro

      // pegando o paragrafo para mudar o nome de dolar para Euro //

      const nomeMoedaFormatado = document.querySelector(".name-value")

      //mudando nome de dolar para Euro//

      nomeMoedaFormatado.innerHTML = "Euro"
      // vamos formatar em parsefloat o valor que ira vim em valorFormatado //

    paragrafoEuro.innerHTML = `${new Intl.NumberFormat("en",{
      style:"currency",
      currency:"EUR"
    }).format(valorFormatado)}`

     }else{

      //mudando de bandeira para dolar //

       bandeiraDoUsa.src ="img.teste/bandeira-usa.png";

    


    const InputReais = document.getElementById("input").value

    const realValue = document.getElementById("real-value");
    realValue.innerHTML = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
    }).format(InputReais)

    // pegando e mudando o nome de Euro para Dolar quando o usuario ecolher dolar //

    const nomeFormatadoParaDolar = document.querySelector(".name-value");

    nomeFormatadoParaDolar.innerHTML = "Dolar"


    const valorDolar = document.getElementById("dolar-value")

    valorDolar.innerHTML= new Intl.NumberFormat('en-us', {
  style: 'currency',
  currency: 'USD'
    }).format(InputReais / dolarValue);

     }









}

// pegando o meu menu //

const meuMenu = document.querySelector(".menu-suspenso")

// colocando meu menu suspenso em um ouvinte de eventos para quando o usuario  escolher mudar automaticamente //

meuMenu.addEventListener("change",brlParaEuro)

// change significa mudança quando o usuario mudar o valor do menu tudo que fizemos vem se realizando em ação para o usuario //



mybutton.addEventListener("click",()=>{

brlAndolar()

   
    
  
})