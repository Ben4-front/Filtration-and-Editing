import ServiceForm from './components/ServiceForm';
import ServiceList from './components/ServiceList';
import SearchFilter from './components/SearchFilter';
import FilterStats from './components/FilterStats';
import './index.css';

function App() {
  return (
    <div className="app-wrapper">
      <h1>Управление услугами</h1>
      
      <div className="main-content">
        <aside>
          <ServiceForm />
        </aside>
        <main>
          <div className="filter-section">
            <SearchFilter />
            <FilterStats />
          </div>
          <ServiceList />
        </main>
      </div>
    </div>
  );
}

export default App;