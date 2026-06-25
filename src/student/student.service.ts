import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        {
            id: 1,
            name: 'Krish',
            age: 23
        },
        {
            id: 2,
            name: 'Naman',
            age: 21
        },
    ]

    // Get
    getAllStudents() {
        return this.students;
    }

    getStudentById(id: number) {
        const student = this.students.find((s) => s.id === id)
        if (!student) throw new NotFoundException("No record with this id found")
        return student
    }

    // Post
    createStudent(data: { name: string; age: number }) {
        const newStudent = {
            id: Date.now(),
            ...data,
        }
        this.students.push(newStudent)
        return newStudent
    }

    // Put
    updateStudent(id: number, data: {name: string; age: number}){
        const index = this.students.findIndex((s) => s.id === id);
        if (index === -1) throw new NotFoundException("No record with this id found")
        this.students[index] = {id, ...data};
        return this.students[index]
    }

    // Patch
    partialUpdateStudent(id: number, data: Partial<{name: string; age: number}>){
        const student = this.getStudentById(id)
        Object.assign(student, data)
        return student;
    }

    // Delete
    deleteStudent(id: number){
        const index = this.students.findIndex((s) => s.id === id);
        if (index === -1) throw new NotFoundException("No record with this id found")
        const deleted = this.students.splice(index, 1)
        return { message: 'Student Deleted', student: deleted[0]}
    }

}
