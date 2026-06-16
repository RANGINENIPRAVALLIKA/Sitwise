import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Needed for [(ngModel)]
import axios from 'axios';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [CommonModule, FormsModule] 
})
export class AppComponent {
  title = 'Smart Seating Arrangement';
  
  rollNoInput: string = '';
  seatingResult: any = null;
  errorMessage: string = '';
  
  // Function to search for seating when user enters a roll number
  async searchSeating() {
    this.seatingResult = null; 
    this.errorMessage = '';    
    
    if (!this.rollNoInput) {
      this.errorMessage = 'Please enter a Roll Number.';
      return;
    }
    
    // **FIX:** Normalize the roll number to uppercase for a consistent search
    const searchRollNo = this.rollNoInput.toUpperCase();
    
    try {
      // Use the corrected, uppercase variable in the URL
      const url = `http://localhost:5000/api/students/${searchRollNo}`; 
      
      const res = await axios.get(url);
      
      this.seatingResult = res.data;
      
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        // Display the normalized roll number in the error message
        this.errorMessage = `Roll Number '${searchRollNo}' not found.`;
      } else {
        this.errorMessage = 'An error occurred while fetching data. Check backend server status.';
      }
    }
  }

  // Admin function to trigger the initial assignment
  async assignSeatsForSetup() {
    try {
      await axios.post('http://localhost:5000/api/students/assign-seats');
      alert('Seating assignment complete. Block data and student roll numbers are now static in MongoDB.');
    } catch (error) {
      // Note: Since the backend is now running, this error often points to a temporary DB connection issue
      alert('Error during seat assignment. Check backend console and MongoDB connection.');
    }
  }
}