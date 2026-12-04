import PageLayout from './components/PageLayout/PageLayout.tsx';
import { HashRouter } from 'react-router';
import 'react-resizable/css/styles.css';
import './App.css';

// https://github.com/atamanov-dmitriy/cheat-sheet/tree/main/git

function App() {
  return (
    <HashRouter>
      <PageLayout />
    </HashRouter>
  );
}

export default App;
