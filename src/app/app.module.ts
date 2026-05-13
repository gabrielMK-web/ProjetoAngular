import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { SelecaoCardComponent } from './selecao-card/selecao-card.component';
import { PlacarPartidaComponent } from './placar-partida/placar-partida.component';


@NgModule({
  declarations: [
    AppComponent,
    SelecaoCardComponent,
    PlacarPartidaComponent,
   
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
