import { Injectable } from '@angular/core';
import { Student } from './student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly key = 'student-crud-data';

  private initialData: Student[] = [
    { id: 1, name: 'John Michael', email: 'john@example.com', course: 'Computer Science', phone: '0712345678' },
    { id: 2, name: 'Mary Joseph', email: 'mary@example.com', course: 'Information Technology', phone: '0756781234' }
  ];

  getStudents(): Student[] {
    const saved = localStorage.getItem(this.key);
    if (!saved) {
      localStorage.setItem(this.key, JSON.stringify(this.initialData));
      return [...this.initialData];
    }
    return JSON.parse(saved) as Student[];
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const students = this.getStudents();
    const id = students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;
    students.push({ id, ...student });
    localStorage.setItem(this.key, JSON.stringify(students));
  }

  updateStudent(updated: Student): void {
    const students = this.getStudents().map(s => s.id === updated.id ? updated : s);
    localStorage.setItem(this.key, JSON.stringify(students));
  }

  deleteStudent(id: number): void {
    const students = this.getStudents().filter(s => s.id !== id);
    localStorage.setItem(this.key, JSON.stringify(students));
  }
}