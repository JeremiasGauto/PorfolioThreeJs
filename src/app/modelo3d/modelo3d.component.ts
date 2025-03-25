import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-modelo3d',
  templateUrl: './modelo3d.component.html',
  styleUrls: ['./modelo3d.component.css'] 
})
export class Modelo3dComponent implements OnInit {

  @ViewChild('rendererContainer', { static: true }) private rendererContainer!: ElementRef;

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private cube: THREE.Mesh;
  private light: THREE.AmbientLight; // Luz ambiental

  constructor() {
    this.scene = new THREE.Scene(); // Creamos la escena
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000); // Cámara para ver la escena
    this.renderer = new THREE.WebGLRenderer(); // Renderer para dibujar la escena
    this.cube = this.createCube(); // Crear cubo
    this.light = new THREE.AmbientLight(0x404040, 100); // Luz ambiental
  }

  ngOnInit(): void {
    this.setupRenderer(); // Configurar el renderer
    this.addLight(); // Agregar la luz ambiental
    this.setupCamera(); // Ajustar la cámara
    this.animate(); // Iniciar la animación
  }

  private setupRenderer(): void {
    // Definir el tamaño del renderer
    this.renderer.setSize(500, 300);
    this.rendererContainer.nativeElement.appendChild(this.renderer.domElement);
  }

  private createCube(): THREE.Mesh {
    // Crear un cubo 3D con un material que interactúe con la luz
    const geometry = new THREE.BoxGeometry(1, 1, 1); // Crear la geometría del cubo
    const material = new THREE.MeshLambertMaterial({ color: 0x00ff00 }); // Material que responde a la luz
    const cube = new THREE.Mesh(geometry, material); // Crear el cubo
    this.scene.add(cube); // Agregar el cubo a la escena
    return cube;
  }

  private addLight(): void {
    // Agregar luz ambiental a la escena
    this.scene.add(this.light);
  }

  private setupCamera(): void {
    // Colocar la cámara lejos del cubo para verlo completo
    this.camera.position.z = 5;
  }

  private animate(): void {
    // Animar el cubo
    requestAnimationFrame(() => this.animate()); // Recursividad para animar
    this.cube.rotation.x += 0.01; // Rotar el cubo en el eje X
    this.cube.rotation.y += 0.01; // Rotar el cubo en el eje Y
    this.renderer.render(this.scene, this.camera); // Renderizar la escena desde la cámara
  }
}
