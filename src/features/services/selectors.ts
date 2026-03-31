import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

// Базовые селекторы
const selectServices = (state: RootState) => state.services.items;
const selectSearchTerm = (state: RootState) => state.filter.searchTerm;

// Селектор отфильтрованных услуг
export const selectFilteredServices = createSelector(
  [selectServices, selectSearchTerm],
  (services, searchTerm) => {
    if (!searchTerm.trim()) return services;
    const lowercasedTerm = searchTerm.toLowerCase();
    return services.filter(service => 
      service.name.toLowerCase().includes(lowercasedTerm)
    );
  }
);

// Селектор статистики
export const selectFilterStats = createSelector(
  [selectFilteredServices, selectServices],
  (filteredServices, allServices) => ({
    found: filteredServices.length,
    total: allServices.length,
  })
);