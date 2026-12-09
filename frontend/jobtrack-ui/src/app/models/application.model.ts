export type ApplicationStatus =
  'Applied' | 'Interview' | 'Rejected' | 'Offer' | 'On Hold';

export interface Application {
  id?: number;
  company: string;
  role: string;
  applicationDate: string;
  status: ApplicationStatus;
}