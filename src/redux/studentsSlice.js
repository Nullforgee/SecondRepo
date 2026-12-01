import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = [
  { id: '1', name: 'Cedric Diggory', house: 'Poufsouffle', year: '6', points: 90 },
  { id: '2', name: 'Cho Chang', house: 'Serdaigle', year: '6', points: 65 },
  { id: '3', name: 'Draco Malfoy', house: 'Serpentard', year: '5', points: 100 },
  { id: '4', name: 'Harry Potter', house: 'Gryffondor', year: '5', points: 150 },
  { id: '5', name: 'Hermione Granger', house: 'Gryffondor', year: '5', points: 120 },
  { id: '6', name: 'Luna Lovegood', house: 'Serdaigle', year: '5', points: 80 },
  { id: '7', name: 'Neville Londubat', house: 'Gryffondor', year: '5', points: 75 },
  { id: '8', name: 'Pansy Parkinson', house: 'Serpentard', year: '5', points: 55 },
];

const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: {
      prepare({ name, house, year }) {
        return { payload: { id: nanoid(), name, house, year, points: 0 } };
      },
      reducer(state, action) {
        state.push(action.payload);
      },
    },
    deleteStudent(state, action) {
      return state.filter(student => student.id !== action.payload);
    },
    awardPoints(state, action) {
      const student = state.find(student => student.id === action.payload);
      if (student) student.points += 10;
    },
    removePoints(state, action) {
      const student = state.find(student => student.id === action.payload);
      if (student) student.points = Math.max(0, student.points - 10);
    },
    updateStudent(state, action) {
      const { id, name, house, year } = action.payload;
      const student = state.find(student => student.id === id);
      if (student) Object.assign(student, { name, house, year });
    },
  },
});

export const { addStudent, deleteStudent, awardPoints, removePoints, updateStudent } = studentsSlice.actions;
export default studentsSlice.reducer;
