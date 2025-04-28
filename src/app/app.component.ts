import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { gsap } from 'gsap';
import { Modelo3dComponent } from './modelo3d/modelo3d.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import FOG from 'vanta/dist/vanta.fog.min'
import * as THREE from 'three';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Modelo3dComponent, NavBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {
  @ViewChild('vanta') vantaRef!: ElementRef;  // Referencia al div con #vanta

  private vantaEffect: any;  // Variable para guardar el efecto de Vanta

  ngAfterViewInit(): void {
   
    if (this.vantaRef) {
      console.log('Referencia al div de Vanta encontrada:', this.vantaRef.nativeElement);
      this.vantaEffect = FOG({
        el: this.vantaRef.nativeElement,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        highlightColor: 0xafafaf,
        midtoneColor: 0xe000ff,
        lowlightColor: 0xff1e,
        blurFactor: 0.90,
        speed: 3.60,
        zoom: 3.00
      });
    }
  }


  ngOnDestroy(): void {
    // Asegúrate de limpiar el efecto cuando el componente se destruya
    if (this.vantaEffect) {
      this.vantaEffect.destroy();
    }
  }
}
