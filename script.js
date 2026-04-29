function busca_pessoa(){

fetch('teste.json')
.then(response => response.json())
.then(ddd =>{
tablet = document.getElementById('lugar');
ddd.forEach(pessoinha => {
    let linha = document.createElement('tr');


    linha.innerHTML =
    "<td>" + pessoinha.nome + "</td>"+
     "<td>" + pessoinha.idade + "</td>"+
      "<td>" + pessoinha.personalidade + "</td>";
    
      tablet.appendChild(linha);
});
})
}