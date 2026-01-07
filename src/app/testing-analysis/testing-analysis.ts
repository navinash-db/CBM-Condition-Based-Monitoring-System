import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-testing-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './testing-analysis.html',
  styleUrls: ['./testing-analysis.css']
})
export class TestingAnalysisComponent {
  isAnalyzing: boolean = false;
  showResult: boolean = false;

  // Form Data
  motorId: string = 'MTR-2024-X1';
  vibration: number = 4.2;
  temperature: number = 65;
  rpm: number = 1750;

  // We inject ChangeDetectorRef to force the screen to update
  constructor(private cdr: ChangeDetectorRef) {}

  runAnalysis() {
    console.log("Analysis started...");
    this.isAnalyzing = true;
    this.showResult = false;

    // Simulate AI Processing Time
    setTimeout(() => {
      console.log("Analysis finished!");
      
      this.isAnalyzing = false;
      this.showResult = true;
      
      // FORCE Angular to update the screen
      this.cdr.detectChanges(); 
    }, 1500);
  }
}