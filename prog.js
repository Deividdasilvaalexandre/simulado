// Volume do cilindro (cm³): Vc=π.r². Hcil, onde: r = raio da base [cm], Hcil = altura do cilindro [cm]
// Volume do barril (m³): Vb = [(π . h) / 12] . (2.y² + z²), onde:
// h = altura[m], y = diâmetro maior [m] e z = diâmetro menor [m]
// O preço unitário do vinho em cm³ da garrafa é R$ 0.02 (dois centavos)
// Custo_garrafa (R$)=Vgarrafa (cm³) * preço_unitário (R$/cm³)
// Preço unitário do vinho no barril deve ser calculado sabendo que: 1 m³ = (100 cm)³ = 100³ = 1.000.000cm³, logo:
// o preço é 1.000.000 * 0.02, ou seja, R$ 20.000,00 (vinte mil) para 1 m³ de barri


function verCustoBar(volumeBar, precoBar){
    return volumeBar * precoBar
}

function verCustoGarrafa(volumeCil, precoGar){
    return volumeCil * precoGar
}

function calcularVolumeBar(altura, diametrome, diametroma){
    const PI = 3.1415927
    return ((PI * altura) / 12) * (2 * diametrome * diametrome + diametroma * diametroma)
}

function calcularVolumeCil(raio, alturaCil){
    const PI = 3.1415927
    return PI * raio * raio * alturaCil
}

let resposta = document.getElementById('resposta')

function principal(){
    let opcao = document.getElementById('opcao').value
    
    const PI = 3.1415927

    let raio = Number(document.getElementById('raio').value)
    let alturaCil = Number(document.getElementById('alturaCil').value)

    let altura = Number(document.getElementById('altura').value)
    let diametrome = Number(document.getElementById('diametrome').value)
    let diametroma = Number(document.getElementById('diametroma').value)

    let precoGar = 0.02
    let precoBar = 20000

    resposta.innerHTML = ''

    let volumeBar = 0, custoBar = 0
    let volumeCil = 0, custoGar = 0 

    if(opcao === 'barril'){
        volumeBar = calcularVolumeBar(altura, diametrome, diametroma)
        custoBar = verCustoBar(volumeBar, precoBar)
        console.log(`O volume dos barris será de ${volumeBar.toFixed(2)} m³.`)
        console.log(`O valor dos barris será de ${custoBar.toFixed(2)} reais.`)
        resposta.innerHTML += `O volume dos barris será de ${volumeBar.toFixed(2)} m³. <br>`
        resposta.innerHTML += `O valor dos barris será de ${custoBar.toFixed(2)} reais. <br>`
    }else if(opcao === 'garrafa'){
        volumeCil = calcularVolumeCil(raio, alturaCil)
        custoGar = verCustoGarrafa(volumeCil, precoGar)
        console.log(`O volume das garrafas será de ${volumeCil.toFixed(2)} cm³.`)
        console.log(`O custo das garrafas será de ${custoGar.toFixed(2)} reais.`)
        resposta.innerHTML += `O volume das garrafas será de ${volumeCil.toFixed(2)} cm³. <br>`
        resposta.innerHTML += `O custo das garrafas será de ${custoGar.toFixed(2)} reais. <br>`
    }else{
        console.log(`Tipo digitado inválido. Digite novamente.`)
        resposta.innerHTML += `Tipo digitado inválido. Digite novamente. <br>`
    }
}