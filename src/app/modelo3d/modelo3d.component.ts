import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap'; // Importamos GSAP



@Component({
  selector: 'app-modelo3d',
  templateUrl: './modelo3d.component.html',
  styleUrls: ['./modelo3d.component.css']
})
export class Modelo3dComponent implements AfterViewInit {
  @ViewChild('rendererContainer', { static: false }) private rendererContainer!: ElementRef;

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls!: OrbitControls;
  private model!: THREE.Object3D; // Variable para almacenar el modelo cargado

  public isLoading = true;

  constructor() {
    this.scene = new THREE.Scene();
    //this.scene.background = new THREE.Color(0x333333);

    const floorGeometry = new THREE.CircleGeometry(10, 64); // Radio 10
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.5,
      roughness: 0.1,
      transparent: true,
      opacity: 0.0
    });
    
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    this.scene.add(floor);
    floor.visible = true;
    floorMaterial.depthWrite = false;

    // Cámara inicial
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.05, 100);

    // Renderizador
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.VSMShadowMap;
    this.renderer.setClearColor(0x000000, 0); // Color de fondo

    // Agregar luces
    this.addLights();

    // Ajustar el tamaño y la cámara cuando la ventana cambie de tamaño
    window.addEventListener('resize', () => this.onWindowResize(), false);
  }

  ngAfterViewInit(): void {
    if (this.rendererContainer) {
      this.rendererContainer.nativeElement.appendChild(this.renderer.domElement);

      // Aquí es donde cargamos el modelo 3D
      this.loadModel('/assets/LaptopModel/scene.gltf').then(() => {
        this.isLoading = false;
        this.setCameraPosition();
        this.animateZoomAndRotation();
        console.log("Modelo cargado");
        this.animate(); // Llamada para iniciar la animación
      }).catch((error) => {
        console.error('Error al cargar el modelo', error);
      });
    }
  }


  private addLights(): void {
    // Luz ambiental tenue
    const ambientLight = new THREE.AmbientLight(0x404040, 10);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xFEF5EA, 15);
    directionalLight.position.set(7, 5, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.normalBias = 0.01;
    this.scene.add(directionalLight);
  }

  loadModel(modelUrl: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const loader = new GLTFLoader();
      loader.load(
        modelUrl,
        (gltf: any) => {
          console.log('Modelo cargado:', gltf); // Añade este log
          this.model = gltf.scene; // Guardamos el modelo cargado
          this.scene.add(this.model);
          this.model.position.y = 0;
          

          this.model.traverse((child: any) => {
            if ((child as THREE.Mesh).isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              // Aquí NO necesitas asignar materiales si ya vienen definidos en el modelo

              
            }
          });

          // Ajustar la cámara para encuadrar el modelo
          this.fitCameraToObject(gltf.scene, 2); // Ajusta este valor para acercar más o menos
          resolve(gltf);
        },
        undefined,
        (error: any) => {
          reject(error);
          console.error('Error al cargar el modelo:', error); // Registra el error en caso de falla
        }
      );
    });
  }
  

  // Función para animar el zoom y la rotación del modelo
  animateZoomAndRotation(): void {
    const modelCenter = new THREE.Vector3();
    this.model.getWorldPosition(modelCenter); // Obtenemos el centro del modelo

    // Usamos GSAP para animar la cámara
    gsap.to(this.camera.position, {
      duration: 5,  // Duración de la animación
      z: this.camera.position.z - 1,  // Zoom hacia el modelo
      ease: 'linear',  // Tipo de easing
      onUpdate: () => { this.controls.update() },  // Aseguramos que los controles se actualicen
    });

    // Usamos GSAP para rotar el modelo 180 grados
    gsap.to(this.model.rotation, {
      duration: 5,  // Duración de la animación
      y: this.model.rotation.y - Math.PI,  // Rotación de 180 grados
      ease: 'linear',
    });
  }

  setCameraPosition(): void {
    if (!this.controls) {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.25;
      this.controls.screenSpacePanning = false;
      this.controls.minPolarAngle = Math.PI / 4; // Evita ver desde abajo
      this.controls.maxPolarAngle = Math.PI / 2.5; // Evita girar demasiado arriba
      this.controls.minDistance = 0.28; // Permitir zoom más cercano
      this.controls.maxDistance = 0.5;  // Permitir alejarse más
    }

    this.controls.update();
  }

  private fitCameraToObject(object: THREE.Object3D, zoomFactor: number = 1.5) {
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // Calcular la distancia ideal basada en el campo de visión (FOV)
    const maxDim = Math.max(size.x, size.y, size.z);
    const fovRad = (this.camera.fov * Math.PI) / 180;
    const distance = (maxDim / 2) / Math.tan(fovRad / 2);

    // Ajustar la posición de la cámara con el factor de zoom
    this.camera.position.set(center.x, center.y, center.z + distance / zoomFactor);
    this.camera.lookAt(center);

    // Actualizar los controles si existen
    if (this.controls) {
      this.controls.target.copy(center);
      this.controls.update();
    }
  }

  animate(): void {
    requestAnimationFrame(() => this.animate());
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 2.0;
  }

  // Función para manejar el redimensionamiento de la ventana
  private onWindowResize(): void {
    // Ajustar la cámara
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();

    // Ajustar el renderizador
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
