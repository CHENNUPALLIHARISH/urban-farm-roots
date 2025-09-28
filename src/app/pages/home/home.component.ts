import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Product {
  name: string;
  description: string;
  price: string;
  icon: string;
}

interface ProcessStep {
  title: string;
  description: string;
}

interface Testimonial {
  name: string;
  content: string;
  location: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  // In the component that renders the footer (layout or shared footer)
currentYear = new Date().getFullYear();

  stats = {
    happyClients: 50,
    projectsCompleted: 75,
    yearsExperience: 3
  };

  products: Product[] = [
    {
      name: 'Home Hydroponic Kit',
      description: 'Perfect for apartments and small spaces. Grow fresh herbs and vegetables year-round.',
      price: '₹17,999',
      icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z M8 21l4-7 4 7'
    },
    {
      name: 'Commercial System',
      description: 'Scalable solutions for restaurants, schools, and commercial growers.',
      price: '₹30,000',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5'
    },
    {
      name: 'Vertical Tower Garden',
      description: 'Maximize your growing space with our innovative vertical hydroponic systems.',
      price: '₹20,000(Per piece)',
      icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
    },
    {
      name: 'Smart Growing Kit',
      description: 'IoT-enabled system with automated monitoring and mobile app control.',
      price: '₹15,000',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z'
    },
    {
      name: 'NFT System',
      description: 'Nutrient Film Technique system ideal for leafy greens and herbs.',
      price: '₹25,000',
      icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M4 6v12h16V6H4z'
    },
    {
      name: 'Deep Water Culture',
      description: 'High-yield system perfect for tomatoes, peppers, and larger plants.',
      price: '₹22,999',
      icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
    }
  ];

  processSteps: ProcessStep[] = [
    {
      title: 'Consultation',
      description: 'Consultation to understand your space, needs, and growing goals.'
    },
    {
      title: 'Custom Design',
      description: 'We design a tailored hydroponic system that fits your specific requirements.'
    },
    {
      title: 'Installation',
      description: 'Professional installation with complete setup and initial plant planting.'
    },
    {
      title: 'Support',
      description: 'Ongoing support, maintenance guidance, and troubleshooting assistance.'
    }
  ];

  testimonials: Testimonial[] = [
    {
      name: 'Priya Sharma',
      content: 'Amazing service! My apartment now has fresh herbs growing year-round. The installation team was professional and the system is so easy to maintain.',
      location: 'Hyderabad, Telangana'
    },
    {
      name: 'Rajesh Kumar',
      content: 'Perfect solution for our restaurant. We now grow our own lettuce and herbs, saving costs and ensuring freshness for our customers.',
      location: 'Bangalore, Karnataka'
    },
    {
      name: 'Anita Reddy',
      content: 'The vertical tower system is incredible! In just a small balcony space, I can grow enough vegetables for my family. Highly recommend Airavatha!',
      location: 'Chennai, Tamil Nadu'
    }
  ];

  constructor() { }

  ngOnInit(): void {
    // Component initialization
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
