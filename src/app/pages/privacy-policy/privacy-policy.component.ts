import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss']
})
export class PrivacyPolicyComponent {
  currentYear=new Date().getFullYear();
  lastUpdated: Date = new Date('2025-09-28');
  contactEmail: string = 'vjs.airavatha@gmail.com';
  contactPhone: string = '+91 89781-30604';
  businessAddress: string = 'Hyderabad, Telangana, India';

  constructor(private router: Router) {}

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest'
      });
    }
  }

  scrollToTop(): void {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  }

  goToHome(): void {
    this.router.navigate(['/']);
  }
}
