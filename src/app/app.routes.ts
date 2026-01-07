import { Routes } from '@angular/router';

import { LoginComponent } from './login/login'; 
import { DashboardComponent } from './dashboard/dashboard'; 
import { UploadDataComponent } from './upload-data/upload-data';
import { EmployeeStatusComponent } from './employee-status/employee-status';
import { IndustryDataComponent } from './industry-data/industry-data';
import { ReportsComponent } from './reports/reports';
import { AuditLogsComponent } from './audit-logs/audit-logs';
import { TestingAnalysisComponent } from './testing-analysis/testing-analysis';
import { SettingsComponent } from './settings/settings';

export const routes: Routes = [
  // 1. Make Login the default page
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  
  // 2. Functional Pages
  { path: 'dashboard', component: DashboardComponent },
  { path: 'testing-analysis', component: TestingAnalysisComponent },
  { path: 'upload-data', component: UploadDataComponent },
  { path: 'employee-status', component: EmployeeStatusComponent },
  { path: 'industry-data', component: IndustryDataComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'audit-logs', component: AuditLogsComponent },
  { path: 'settings', component: SettingsComponent }
];