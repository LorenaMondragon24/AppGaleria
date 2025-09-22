import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { HomePage } from './home.page';

@NgModule({
  imports: [
    IonicModule,       // Componentes de Ionic
    CommonModule,      // Directivas comunes de Angular (*ngIf, *ngFor, etc.)
    FormsModule,       // Formularios
    RouterModule.forChild([{ path: '', component: HomePage }]) // Rutas del módulo
  ],
  declarations: [HomePage]
})
export class HomePageModule {}