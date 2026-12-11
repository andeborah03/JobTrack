import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { ApplicationService } from '../../services/application';
import { FormsModule } from '@angular/forms';
import { Application, ApplicationStatus } from '../../models/application.model';

@Component({
  imports: [NgClass, FormsModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {

  applications: Application[] = [];
  searchText = '';
  selectedStatus = 'All';

  constructor(private applicationService: ApplicationService, 
    private cdr:ChangeDetectorRef) { }




  ngOnInit(): void {
    this.applicationService.getApplications().subscribe({
      next: (data) => {
        this.cdr.markForCheck();
        this.applications = data;
        
      },
      error: (err) => {
        console.error('Error fetching applications:', err);
      }
    });
  }


  get filteredApplications() {

    return this.applications.filter(app => {

      const matchesSearch =
        app.company.toLowerCase().includes(this.searchText.toLowerCase()) ||
        app.role.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesStatus =
        this.selectedStatus === 'All' ||
        app.status === this.selectedStatus;

      return matchesSearch && matchesStatus;

    });

  }

  resetFilters() {
    this.searchText = '';
    this.selectedStatus = 'All';
  }

  get totalApplications() {
    return this.applications.length;
  }

  get interviews() {
    return this.applications.filter(
      app => app.status === 'Interview'
    ).length;
  }

  get pending() {
    return this.applications.filter(
      app => app.status === 'Applied' ||
        app.status === 'On Hold'
    ).length;
  }

  get offers() {
    return this.applications.filter(
      app => app.status === 'Offer'
    ).length;
  }


  updateStatus(app: Application, event: Event) {
    const previousStatus = app.status;
    const newStatus = (event.target as HTMLSelectElement).value as ApplicationStatus;
    
    app.status = newStatus;
    this.cdr.markForCheck();

    this.applicationService.updateApplicationStatus(app, newStatus).subscribe({
      next: (updatedData) => {
        app.status= updatedData.status;
        this.cdr.markForCheck();
        console.log('Application status updated:', updatedData);
      }
      ,

      error: (errMsg) => {
        app.status = previousStatus;
        this.cdr.markForCheck();
        console.error('Error updating application status:', errMsg);
      }
    })

  }


  deleteApplication(app: Application) {
    const confirmDelete = confirm(
      'Are you sure you want to delete this application?'
    );
    if (confirmDelete) {
      this.applicationService.deleteApplication(app.id!).subscribe({
        next: () => {
        this.applications = this.applications.filter(
          application => application.id !== app.id
        );
        this.cdr.markForCheck();
        alert('Application deleted successfully!');
      },
        error: (errMsg) => {
          console.error('Error deleting application:', errMsg);
        }
      })
    }
  }


}
