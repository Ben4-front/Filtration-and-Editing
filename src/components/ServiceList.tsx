import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectFilteredServices } from '../features/services/selectors';
import { deleteService } from '../features/services/servicesSlice';
import { startEditing, cancelEditing } from '../features/services/formSlice';

export default function ServiceList() {
  const dispatch = useAppDispatch();
  const filteredServices = useAppSelector(selectFilteredServices);
  const editingId = useAppSelector(state => state.form.editingId);
  const searchTerm = useAppSelector(state => state.filter.searchTerm);

  const handleDelete = (id: string) => {
    dispatch(deleteService(id));
    if (editingId === id) {
      dispatch(cancelEditing());
    }
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return <span>{text}</span>;
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, i) => 
          regex.test(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>
        )}
      </span>
    );
  };

  if (filteredServices.length === 0) {
    return <div className="empty-list">Услуги не найдены</div>;
  }

  return (
    <ul className="service-list">
      {filteredServices.map(service => (
        <li key={service.id} className={editingId === service.id ? 'editing-item' : ''}>
          <div className="service-info">
            {highlightText(service.name, searchTerm)} 
            <span className="price">{service.price} ₽</span>
          </div>
          <div className="service-actions">
            <button onClick={() => dispatch(startEditing(service))}>✎ Редактировать</button>
            <button onClick={() => handleDelete(service.id)} className="delete-btn">✕</button>
          </div>
        </li>
      ))}
    </ul>
  );
}