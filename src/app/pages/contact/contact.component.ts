import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[+]?[1-9][\d\s\-\(\)]{7,15}$/)]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
    });
  }

onSubmit(): void {
  if (this.contactForm.valid) {
    this.isSubmitting = true;
    this.submitMessage = '';

    console.log('📝 Form values:', this.contactForm.value);

    this.contactService.sendContact(this.contactForm.value).subscribe({
      next: (response: any) => {
        console.log('✅ SUCCESS Response:', response);
        console.log('✅ Response type:', typeof response);
        console.log('✅ Response keys:', Object.keys(response));
        
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.submitMessage = response?.message || 'Thank you for your message!';
        this.contactForm.reset();
      },
      error: (error: any) => {
        console.log('❌ Error object:', error);
        console.log('❌ Error status:', error.status);
        console.log('❌ Error body:', error.error);
        
        this.isSubmitting = false;
        
        // If status is 200, it's actually a success!
        if (error.status === 200) {
          console.log('🎉 Status 200 - This is actually SUCCESS!');
          this.submitSuccess = true;
          this.submitMessage = 'Thank you for your message! (Status 200 received)';
          this.contactForm.reset();
        } else {
          this.submitSuccess = false;
          this.submitMessage = 'Something went wrong. Please try again later.';
        }
      }
    });
  }
}


  private getFormErrors(): any {
    const formErrors: any = {};
    Object.keys(this.contactForm.controls).forEach(key => {
      const control = this.contactForm.get(key);
      if (control && !control.valid && control.touched) {
        formErrors[key] = control.errors;
      }
    });
    return formErrors;
  }
}
