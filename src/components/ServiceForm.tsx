import React from 'react';
import { nanoid } from '@reduxjs/toolkit';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setFormField, cancelEditing, setValidationError } from '../features/services/formSlice';
import { addService, updateService } from '../features/services/servicesSlice';

export default function ServiceForm() {
  const dispatch = useAppDispatch();
  const { name, price, editingId, errors } = useAppSelector(state => state.form);

  const validateForm = () => {
    const newErrors: { name?: string; price?: string } = {};
    let isValid = true;

    if (name.trim().length < 2) {
      newErrors.name = 'Минимум 2 символа';
      isValid = false;
    }

    const priceNum = Number(price);
    if (!price || isNaN(priceNum) || priceNum <= 0) {
      newErrors.price = 'Цена должна быть больше 0';
      isValid = false;
    }

    if (!isValid) {
      dispatch(setValidationError(newErrors));
    }
    return isValid;
  };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();

    if (!validateForm()) return;

    if (editingId) {
      dispatch(updateService({ id: editingId, name, price: Number(price) }));
    } else {
      dispatch(addService({ id: nanoid(), name, price: Number(price) }));
    }
    dispatch(cancelEditing());
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h3>{editingId ? `Редактирование: ${name || 'услуги'}` : 'Добавление услуги'}</h3>
      
      <div className="input-group">
        <input
          type="text"
          placeholder="Название услуги"
          value={name}
          onChange={(e) => dispatch(setFormField({ field: 'name', value: e.target.value }))}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="input-group">
        <input
          type="number"
          placeholder="Цена"
          value={price}
          onChange={(e) => dispatch(setFormField({ field: 'price', value: e.target.value }))}
        />
        {errors.price && <span className="error">{errors.price}</span>}
      </div>

      <div className="button-group">
        <button type="submit" className="save-btn">Save</button>
        {editingId && (
          <button type="button" onClick={() => dispatch(cancelEditing())} className="cancel-btn">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}