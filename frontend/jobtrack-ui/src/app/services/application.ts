import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Application, ApplicationStatus } from '../models/application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {


  private apiUrl = 'http://localhost:8080/api/applications';

  constructor(private http: HttpClient) {

  }
  
  getApplications() {
    return this.http.get<Application[]>(
      `${this.apiUrl}/fetch`
    );
  }

  saveApplication(application: Application) {
    return this.http.post<Application>(
      `${this.apiUrl}/save`,
      application
    );
  }

  updateApplicationStatus(
    application: Application,
    newStatus: ApplicationStatus
  ) {
    const updatedApplication = {
      ...application,
      status: newStatus
    };

    return this.http.put<Application>(
      `${this.apiUrl}/update/${application.id}`,
      updatedApplication
    );
  }

  deleteApplication(id: number) {
    return this.http.delete(
      `${this.apiUrl}/delete/${id}`,
      { responseType: 'text' }
    );
  }

}
