function contar(){
    inicio = document.getElementById('inicio')
    fim = document.getElementById('fim')
    passo = document.getElementById('passo')
    contagem = document.getElementById('contagem')

    ini = Number(inicio.value)
    end = Number(fim.value)
    pass = Number(passo.value)
    contagem.innerHTML = 'contando: '
    if (ini > end || pass < 1){
        alert('ERRO reveja os dados e tente novamente!')
    } else{
        while (ini <= end){
        contagem.innerHTML += (ini + ' 👉 ')
        ini += pass
        }
    }
}