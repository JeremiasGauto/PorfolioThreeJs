import { Component } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'app-nav-bar',
  imports: [],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

  ngOnInit() {

    gsap.fromTo(
      "#navbar-links",
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 6, ease: "power3.out", delay: 2.5 }
    );
  }
}
