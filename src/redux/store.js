import { configureStore } from '@reduxjs/toolkit';
import students from './studentsSlice';
import filters from './filtersSlice';
import form from './formSlice';

export function createHogwartsStore() {
  return configureStore({ reducer: { students, filters, form } });
}
