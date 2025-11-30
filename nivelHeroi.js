let nomeHeroi = "Edivaldo"
let pontosXP = 1000
let nivelHeroi = ["Ferro", "Bronze", "Prata", "Ouro", "Platina", "Ascendente", "Imortal", "Radiante"]
const msg1 = "O Herói de nome "
const msg2 = " está no nível de "

/* 
tentei usar switch (pontosXP) porém dá erro, pois não faz sentido
pois na verdade, o switch verifica se o "case" é verdadeiro, então a comparação fica no case e por isso tenho que usar o switch verificando se de fato qual case é true "verdade"
*/
switch (true){
	case (pontosXP <= 1000):
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[0])
    	break
	case ((pontosXP > 1000) && (pontosXP <= 2000)):
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[1])
    	break  
	case ((pontosXP > 2000) && (pontosXP <= 5000)):
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[2])
    	break 
	case ((pontosXP > 5000) && (pontosXP <= 7000)):
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[3])
    	break 
	case ((pontosXP > 7000) && (pontosXP <= 8000)):
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[4])
    	break 
    case ((pontosXP > 8000) && (pontosXP <= 9000)):
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[5])
    	break 
	case ((pontosXP > 9000) && (pontosXP <= 10000)):
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[6])
    	break 
    default:
    	console.log(msg1 + nomeHeroi + msg2 + nivelHeroi[7])
    	break 
}


/*
não vi aonde encaixar um laço de repetição, pois o programa só tem que ser executado uma vez, nap
*/