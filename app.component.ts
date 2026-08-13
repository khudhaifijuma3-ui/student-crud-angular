import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from './student';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  students: Student[] = [];
  searchTerm = '';
  editingId: number | null = null;
  message = '';

  form: Omit<Student, 'id'> = {
    name: '',
    email: '',
    course: '',
    phone: ''
  };

  constructor(private studentService: StudentService) {
    this.loadStudents();
  }

  get filteredStudents(): Student[] {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.students;
    return this.students.filter(s =>
      s.name.toLowerCase().includes(term) ||
      s.email.toLowerCase().includes(term) ||
      s.course.toLowerCase().includes(term) ||
      s.phone.toLowerCase().includes(term)
    );
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  submit(): void {
    if (!this.form.name.trim() || !this.form.email.trim() || !this.form.course.trim()) {
      this.showMessage('Please fill in Name, Email and Course.');
      return;
    }

    if (this.editingId === null) {
      this.studentService.addStudent({
        name: this.form.name.trim(),
        email: this.form.email.trim(),
        course: this.form.course.trim(),
        phone: this.form.phone.trim()
      });
      this.showMessage('Student added successfully.');
    } else {
      this.studentService.updateStudent({
        id: this.editingId,
        name: this.form.name.trim(),
        email: this.form.email.trim(),
        course: this.form.course.trim(),
        phone: this.form.phone.trim()
      });
      this.showMessage('Student updated successfully.');
    }

    this.loadStudents();
    this.resetForm();
  }

  edit(student: Student): void {
    this.editingId = student.id;
    this.form = {
      name: student.name,
      email: student.email,
      course: student.course,
      phone: student.phone
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  delete(id: number): void {
    if (!confirm('Are you sure you want to delete this student?')) return;
    this.studentService.deleteStudent(id);
    this.loadStudents();
    this.showMessage('Student deleted successfully.');
  }

  resetForm(): void {
    this.editingId = null;
    this.form = { name: '', email: '', course: '', phone: '' };
  }

  private showMessage(text: string): void {
    this.message = text;
    setTimeout(() => this.message = '', 2500);
  }
}