import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { gsap } from 'gsap';
import { Modelo3dComponent } from './modelo3d/modelo3d.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Modelo3dComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'PorfolioThreeJs';


  ngOnInit(): void {
    // Verifica que la animación esté apuntando al selector correcto
    gsap.fromTo('.box',
      {
        x: -500,  // Empieza fuera de la pantalla hacia la izquierda
      },
      {
        x: 200,     // Mueve el texto hasta su posición original
        duration: 2,
        ease: 'power2.out',
      }
    );
  }
}

