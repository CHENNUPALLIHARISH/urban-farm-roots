import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
CommonModule
@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  imports:[CommonModule]
})
export class ServicesComponent {
  services = [
    'Hydroponics System Establishment',
    'Crop Management',
    'Irrigation Systems',
    'Consultation',
    'Nutrient Guidance',
    'Harvesting',
    'Lawn Grass Services',
    'Normal Farming Help',
    'Irrigation System Setup'
  ];
}
