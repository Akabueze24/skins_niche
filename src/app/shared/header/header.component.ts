import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  mobileNavOpen = false;

  toggleMobileNav() {
    this.mobileNavOpen = !this.mobileNavOpen;
    document.body.style.overflow = this.mobileNavOpen ? 'hidden' : '';
  }

  // Close mobile nav on resize to desktop
  @HostListener('window:resize', [])
  onResize() {
    if (window.innerWidth > 767 && this.mobileNavOpen) {
      this.mobileNavOpen = false;
      document.body.style.overflow = '';
    }
  }

  // Add shadow to header on scroll
  @HostListener('window:scroll', [])
  onScroll() {
    const header = document.querySelector('.main-header') as HTMLElement;
    if (header) {
      header.style.boxShadow = window.scrollY > 10
        ? '0 2px 24px rgba(44,31,20,0.08)'
        : 'none';
    }
  }
}
