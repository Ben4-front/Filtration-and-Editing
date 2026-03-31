import { useAppSelector } from '../app/hooks';
import { selectFilterStats } from '../features/services/selectors';

export default function FilterStats() {
  const { found, total } = useAppSelector(selectFilterStats);
  const searchTerm = useAppSelector(state => state.filter.searchTerm);

  if (total === 0) return <div className="stats">Нет добавленных услуг</div>;
  if (!searchTerm) return <div className="stats">Всего услуг: {total}</div>;

  return (
    <div className="stats">
      Найдено: {found} из {total} услуг
    </div>
  );
}