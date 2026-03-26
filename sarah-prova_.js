let jogador = "X", jogadas = 0, vitoria= false;
const casas = document.querySelectorAll('.casa');
const info = document.querySelector('#jogador-vez');
const pontos = document.querySelectorAll('.pontuacao');
let score = [0, 0];


const combos = [
      [0,1,2], [3,4,5], [6,7,8], // Linhas
	  [0,3,6], [1,4,7], [2,5,8], // Colunas
	  [0,4,8], [2,4,6]           //Diagonais
];
casas.forEach(casa => {
	casa.addEventListener('click', ()=> {
		if (casa.innerHTML === "" && !vitoria) {
			casa.innerHTML = jogador;
			jogadas++;
			checarVencedor();
			if(!vitoria) {
				jogador = (jogador === "X") ? "0" : "X";
				info.innerHTML = `Vez de jogador ${jogador === "X" ? 1 : 2}`;
			}
		}
	});
});

function checarVencedor() {
	combos.forEach(c => {
		if (casas[c[0]].innerHTML !== "" &&
		    casas[c[0]].innerHTML === casas[c[1]].innerHTML &&
			casas[c[0]].innerHTML === casas[c[2]].innerHTML) {
				
				vitoria = true;
				info.innerHTML = `Jogador ${jogador === "X" ? 1 : 2} venceu!`;
				let idx = jogador === "X" ? 0 : 1;
				score[idx]++;
				pontos[idx].innerHTML = score[idx];
			}
	});
	if (jogadas === 9 && !vitoria) info.innerHTML = "Deu Velha!";
}
document.querySelector('button').onclick = () => {
	casas.forEach(c => c.innerHTML = "");
	vitoria = false; jogadas = 0; jogador = "X";
	info.innerHTML = "Vez de jogador 1";
};