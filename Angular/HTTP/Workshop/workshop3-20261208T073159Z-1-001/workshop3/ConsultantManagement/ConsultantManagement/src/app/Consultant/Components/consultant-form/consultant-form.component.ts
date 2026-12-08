import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Consultant } from '../../model/consultant';
import { ConsultantService } from '../../Services/consultant.service';

@Component({
  selector: 'app-consultant-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './consultant-form.component.html',
  styleUrl: './consultant-form.component.css'
})
export class ConsultantFormComponent implements OnChanges {

  @Input() consultant: Consultant | null = null;

  // Emits the success message to show in the list
  @Output() saved = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();

  name = '';
  experience: number | null = null;
  specialization = '';
  email = '';

  isLoading = false;
  errorMessage = '';

  constructor(private consultantService: ConsultantService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['consultant']) {
      this.name = this.consultant?.name ?? '';
      this.experience = this.consultant?.experience ?? null;
      this.specialization = this.consultant?.specialization ?? '';
      this.email = this.consultant?.email ?? '';
      this.errorMessage = '';
    }
  }

  get isEditMode(): boolean {
    return !!this.consultant?.id;
  }

  onSubmit(): void {
    const data: Consultant = {
      name: this.name.trim(),
      experience: Number(this.experience),
      specialization: this.specialization.trim(),
      email: this.email.trim()
    };

    if (
      !data.name ||
      !data.specialization ||
      !data.email ||
      this.experience === null ||
      isNaN(data.experience) ||
      data.experience < 0
    ) {
      this.errorMessage = 'Please enter valid consultant details.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const request = this.isEditMode
      ? this.consultantService.updateConsultant(this.consultant!.id!, data)
      : this.consultantService.addConsultant(data);

    request.subscribe({
      next: () => {
        this.isLoading = false;
        this.saved.emit(
          this.isEditMode
            ? `Consultant "${data.name}" updated successfully.`
            : `Consultant "${data.name}" added successfully.`
        );
      },
      error: (error) => {
        console.error('Error saving consultant', error);
        this.isLoading = false;
        this.errorMessage = 'Unable to save consultant. Please try again.';
      }
    });
  }
}
