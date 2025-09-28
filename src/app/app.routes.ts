import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { TestimonialsComponent } from './pages/testimonials/testimonials.component';
//import { GalleryComponent } from './pages/gallery/gallery.component';
import { ContactComponent } from './pages/contact/contact.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { TeamComponent } from './pages/team/team.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Urban Farm Roots — Home' },
  { path: 'about', component: AboutComponent, title: 'About' },
  { path: 'services', component: ServicesComponent, title: 'Services' },
  { path: 'team', component: TeamComponent, title: 'Team' },
  { path: 'contact', component: ContactComponent, title: 'Contact' },
  { path: 'privacy', component: PrivacyPolicyComponent, title: 'Privacy Policy' }, // Fixed spacing and title
  { path: '**', redirectTo: '' }
];
