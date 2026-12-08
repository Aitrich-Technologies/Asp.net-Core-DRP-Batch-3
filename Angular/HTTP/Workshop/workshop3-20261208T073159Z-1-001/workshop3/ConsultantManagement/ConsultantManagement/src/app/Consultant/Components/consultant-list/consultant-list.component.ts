import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Consultant } from '../../model/consultant';
import { ConsultantService } from '../../Services/consultant.service';
import { ConsultantFormComponent } from '../consultant-form/consultant-form.component';

@Component({
  selector: 'app-consultant-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ConsultantFormComponent],
  templateUrl: './consultant-list.component.html',
  styleUrl: './consultant-list.component.css'
})
export class ConsultantListComponent implements OnInit, OnDestroy {

  consultants: Consultant[] = [];

  searchText = '';
  isLoading = false;
  showForm = false;
  selectedConsultant: Consultant | null = null;

  successMessage = '';
  errorMessage = '';
  private messageTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(private consultantService: ConsultantService) {}

  ngOnInit(): void {
    this.loadConsultants();
  }

  ngOnDestroy(): void {
    clearTimeout(this.messageTimer);
  }

  // Load consultants from JSON Server
  loadConsultants(): void {
    this.isLoading = true;

    this.consultantService.getConsultants().subscribe({
      next: (data) => {
        this.consultants = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading consultants', error);
        this.isLoading = false;
        this.showError('Unable to load consultants. Is JSON Server running on port 3000?');
      }
    });
  }

  // Search by consultant name
  get filteredConsultants(): Consultant[] {
    const term = this.searchText.trim().toLowerCase();
    return this.consultants.filter(c => c.name.toLowerCase().includes(term));
  }

  // Summary cards
  get specializationCount(): number {
    return new Set(this.consultants.map(c => c.specialization.trim().toLowerCase())).size;
  }

  get averageExperience(): number {
    if (!this.consultants.length) {
      return 0;
    }
    const total = this.consultants.reduce((sum, c) => sum + Number(c.experience), 0);
    return Math.round((total / this.consultants.length) * 10) / 10;
  }

  get seniorCount(): number {
    return this.consultants.filter(c => Number(c.experience) >= 5).length;
  }

  initials(name: string): string {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0].toUpperCase())
      .join('');
  }

  // Open add form
  addNewConsultant(): void {
    this.selectedConsultant = null;
    this.showForm = true;
  }

  // Open edit form
  editConsultant(consultant: Consultant): void {
    this.selectedConsultant = { ...consultant };
    this.showForm = true;
  }

  // Handle successful add or update
  onSaved(message: string): void {
    this.showForm = false;
    this.selectedConsultant = null;
    this.showSuccess(message);
    this.loadConsultants();
  }

  // Close form
  onCancelled(): void {
    this.showForm = false;
    this.selectedConsultant = null;
  }

  // Delete with confirmation
  deleteConsultant(consultant: Consultant): void {
    if (!consultant.id) {
      return;
    }

    const confirmed = confirm(`Are you sure you want to delete ${consultant.name}?`);

    if (confirmed) {
      this.consultantService.deleteConsultant(consultant.id).subscribe({
        next: () => {
          this.showSuccess(`Consultant "${consultant.name}" deleted successfully.`);
          this.loadConsultants();
        },
        error: (error) => {
          console.error('Error deleting consultant', error);
          this.showError('Unable to delete consultant.');
        }
      });
    }
  }

  closeMessage(): void {
    this.successMessage = '';
    this.errorMessage = '';
    clearTimeout(this.messageTimer);
  }

  private showSuccess(message: string): void {
    this.errorMessage = '';
    this.successMessage = message;
    this.autoHide();
  }

  private showError(message: string): void {
    this.successMessage = '';
    this.errorMessage = message;
    this.autoHide();
  }

  private autoHide(): void {
    clearTimeout(this.messageTimer);
    this.messageTimer = setTimeout(() => this.closeMessage(), 4000);
  }
}
