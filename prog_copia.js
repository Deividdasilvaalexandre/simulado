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

function principal(){
    let opcao = 'garrafa'

    let raio = 0, alturaCil = 0
    const PI = 3.1415927
    let altura = 0, diametrome = 0, diametroma = 0
    let precoGar = 0.02
    let precoBar = 20000

    let volumeBar = ((PI * altura) / 12) * (2 * diametrome * diametrome + diametroma * diametroma)
    let volumeCil = PI * raio * raio * alturaCil

    let custoBar = volumeBar * precoBar
    let custoGar = volumeCil * precoGar

    if(opcao === 'barril'){
        console.log(`O valor de ${volumeBar.toFixed(2)} m³ de vinho em um barril terá um custo de ${custoBar.toFixed(2)} reais.`)
    }else if(opcao === 'garrafa'){
        console.log(`O valor de ${volumeCil.toFixed(2)} cm³ de garrafas de vinhos terá um custo de ${custoGar.toFixed(2)} reais.`)
    }else{
        console.log(`Tipo digitado inválido. Digite novamente.`)
    }
}

principal()