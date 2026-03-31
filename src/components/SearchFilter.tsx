import { useEffect, useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setSearchTerm, clearSearch } from '../features/services/filterSlice';

export default function SearchFilter() {
  const dispatch = useAppDispatch();
  const searchTermRedux = useAppSelector(state => state.filter.searchTerm);
  
  const [localTerm, setLocalTerm] = useState(searchTermRedux);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalTerm(searchTermRedux);
  }, [searchTermRedux]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchTerm(localTerm));
    }, 300);
    return () => clearTimeout(timer);
  }, [localTerm, dispatch]);

  const handleClear = () => {
    dispatch(clearSearch());
    inputRef.current?.focus();
  };

  return (
    <div className="search-container">
      <input
        ref={inputRef}
        type="text"
        placeholder="Поиск услуг..."
        value={localTerm}
        onChange={(e) => setLocalTerm(e.target.value)}
      />
      {localTerm && (
        <button onClick={handleClear} className="clear-btn" title="Очистить поиск">✕</button>
      )}
    </div>
  );
}