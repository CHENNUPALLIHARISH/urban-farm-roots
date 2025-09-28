import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

interface TeamMember {
  name: string;
  position: string;
  description: string;
  email: string;
  phone: string;
  skills: string[];
  department: string;
  imageUrl?: string; // For future use when you add actual photos
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss']
})
export class TeamComponent implements OnInit {

  companyInfo = {
    name: 'Airavatha Urban Farm Roots',
    description: 'Leading innovation in sustainable urban agriculture'
  };

  teamMembers: TeamMember[] = [
    {
      name: 'V. Jayanth Sakar',
      position: 'Founder & CEO',
      description: 'Visionary leader driving the mission to revolutionize urban agriculture. With extensive experience in business development and sustainable farming, Jayanth leads our strategic initiatives and ensures we deliver innovative solutions that meet our clients\' evolving needs.',
      email: 'vjs.airavatha@gmail.com',
      phone: '+91 89781-30604',
      skills: ['Strategic Planning', 'Business Development', 'Agricultural Innovation', 'Leadership', 'Sustainable Farming'],
      department: 'Leadership'
    },
    {
      name: 'Chennupalli Harish',
      position: 'COO (Chief Operating Officer)',
      description: 'Ensuring operational excellence and seamless delivery of our hydroponic systems. Harish oversees daily operations, supply chain management, and quality assurance to guarantee that every project meets our high standards of excellence.',
      email: 'harish.chennupalli@airavatha.com',
      phone: '+91 89781-30605',
      skills: ['Operations Management', 'Supply Chain', 'Quality Assurance', 'Process Optimization', 'Team Management'],
      department: 'Operations'
    },
    {
      name: 'B. Vardhan Naik',
      position: 'CTO (Chief Technology Officer)',
      description: 'Driving technological innovation and advancing our hydroponic system designs. Vardhan leads our technical team in developing cutting-edge solutions that combine IoT, automation, and agricultural science for optimal growing conditions.',
      email: 'bvn.airavatha@gmail.com',
      phone: '+91 89781-30606',
      skills: ['IoT Systems', 'Automation', 'System Design', 'Agricultural Technology', 'Innovation'],
      department: 'Technology'
    },
    {
      name: 'Peddineni Jahnavi',
      position: 'Business Development Head',
      description: 'Building strategic partnerships and expanding our reach in urban farming markets. Jahnavi identifies new business opportunities, develops client relationships, and ensures our solutions reach communities that can benefit most from urban agriculture.',
      email: 'jahnavi.peddineni@airavatha.com',
      phone: '+91 89781-30607',
      skills: ['Business Development', 'Partnership Management', 'Market Analysis', 'Client Relations', 'Strategic Growth'],
      department: 'Business Development'
    },
    {
      name: 'M. Dimple Vaishnavi',
      position: 'Team Lead - Project Management',
      description: 'Leading project execution and ensuring quality delivery of our solutions. Dimple coordinates between different departments, manages project timelines, and ensures that every installation meets our quality standards and client expectations.',
      email: 'dimple.vaishnavi@airavatha.com',
      phone: '+91 89781-30608',
      skills: ['Project Management', 'Quality Control', 'Team Coordination', 'Client Communication', 'Process Management'],
      department: 'Project Management'
    },
    {
      name: 'B. Vasu Naik',
      position: 'Team Lead - Technical Operations',
      description: 'Coordinating team efforts and maintaining excellence in technical operations. Vasu oversees installation teams, provides technical guidance, and ensures that our hydroponic systems are implemented with precision and attention to detail.',
      email: 'vasu.naik@airavatha.com',
      phone: '+91 89781-30609',
      skills: ['Technical Operations', 'Installation Management', 'Team Leadership', 'Quality Assurance', 'Customer Support'],
      department: 'Technical Operations'
    }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit(): void {
    // Only scroll to top if running in browser (not during SSR)
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, 0);
    }
  }
  // In the component that renders the footer (layout or shared footer)
currentYear = new Date().getFullYear();


  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  // Method to handle email clicks
  sendEmail(email: string, memberName: string): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const subject = `Inquiry regarding Airavatha Urban Farm Roots - ${memberName}`;
        const body = `Dear ${memberName},\n\nI would like to inquire about your hydroponic solutions.\n\nBest regards`;
        const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoLink;
      } catch (error) {
        console.warn('Could not open email client:', error);
        // Fallback: copy email to clipboard
        this.copyToClipboard(email, 'Email address');
      }
    }
  }

  // Method to handle phone calls
  callPhone(phone: string): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        window.location.href = `tel:${phone}`;
      } catch (error) {
        console.warn('Could not initiate phone call:', error);
        this.copyToClipboard(phone, 'Phone number');
      }
    }
  }

  // Method to copy text to clipboard
  copyToClipboard(text: string, type: string): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            console.log(`${type} copied to clipboard`);
            // You could add a toast notification here
            alert(`${type} copied to clipboard: ${text}`);
          }).catch(err => {
            console.warn(`Could not copy ${type}:`, err);
            this.fallbackCopy(text, type);
          });
        } else {
          this.fallbackCopy(text, type);
        }
      } catch (error) {
        console.warn(`Error copying ${type}:`, error);
      }
    }
  }

  // Fallback copy method
  private fallbackCopy(text: string, type: string): void {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      
      if (successful) {
        console.log(`${type} copied to clipboard (fallback method)`);
        alert(`${type} copied to clipboard: ${text}`);
      } else {
        console.warn(`Could not copy ${type} (fallback method failed)`);
        alert(`Please manually copy this ${type.toLowerCase()}: ${text}`);
      }
    } catch (err) {
      console.warn(`Fallback copy failed for ${type}:`, err);
      alert(`Please manually copy this ${type.toLowerCase()}: ${text}`);
    }
  }

  // Method to get team member by department
  getTeamMembersByDepartment(department: string): TeamMember[] {
    return this.teamMembers.filter(member => member.department === department);
  }

  // Method to scroll to team member section
  scrollToMember(memberId: number): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const element = document.getElementById(`member-${memberId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } catch (error) {
        console.warn('Could not scroll to member:', error);
      }
    }
  }
}
