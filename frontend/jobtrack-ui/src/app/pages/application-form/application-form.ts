import { Component ,ChangeDetectorRef} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApplicationService } from '../../services/application';
import { Application, ApplicationStatus } from '../../models/application.model';
import {Router} from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-application-form',
  styleUrl: './application-form.css',
  templateUrl: './application-form.html',
})
export class ApplicationForm {

  constructor(private applicationService: ApplicationService,
    private cdr: ChangeDetectorRef,
     private router: Router
  ) { }

  companyName = '';
  jobRole = '';
  applicationDate = '';
  status: ApplicationStatus = 'Applied';

  today = new Date().toISOString().split('T')[0];

  addApplication() {

  const confirmAdd = confirm(
    'Are you sure you want to add this application?'
  );

  if (!confirmAdd) {
    return;
  }

  const application: Application = {
    company: this.companyName,
    role: this.jobRole,
    applicationDate: this.applicationDate,
    status: this.status
  };

  this.applicationService.saveApplication(application).subscribe({

    next: () => {

      this.companyName = '';
      this.jobRole = '';
      this.applicationDate = '';
      this.status = 'Applied';

      this.cdr.markForCheck();

      alert('Application added successfully!');

      this.router.navigate(['/view']);


    },

    error: (err) => {
      console.error('Error adding application:', err);
      
      alert('Failed to add application. Please try again.');
    }

  });
}

}
