import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-placar-partida',
  templateUrl: './placar-partida.component.html',
  styleUrls: ['./placar-partida.component.css']
})

export class PlacarPartidaComponent {

  @Input() nomeTimeA: string = '';
  @Input() nomeTimeB: string = '';

  placarA: number = 0;
  placarB: number = 0;

  jogoFinalizado: boolean = false;
  mensagemFinal: string = '';

  adicionarGolA() {
    // Só adiciona gol se o jogo não acabou
    if (!this.jogoFinalizado) {
      this.placarA++;
    }
  }

  adicionarGolB() {
    // Só adiciona gol se o jogo não acabou
    if (!this.jogoFinalizado) {
      this.placarB++;
    }
  }

  finalizarPartida() {

    // Finaliza o jogo
    this.jogoFinalizado = true;

    // Verifica vencedor
    if (this.placarA > this.placarB) {

      this.mensagemFinal =
        'Vencedor: ' + this.nomeTimeA + ' Campeão!';

    } else if (this.placarB > this.placarA) {

      this.mensagemFinal =
        'Vencedor: ' + this.nomeTimeB + ' Campeão!';

    } else {

      this.mensagemFinal = 'Empate!';

    }
  }
}