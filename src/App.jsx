import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import { AppProvider } from './contexts/AppContext';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import FolderStructurePage from './components/FolderStructurePage';
import BuildToolsPage from './components/BuildToolsPage';
import EnvironmentPage from './components/EnvironmentPage';
import ProductionPage from './components/ProductionPage';
import ApiPage from './components/ApiPage';
import { ROUTES } from './utils/constants';
import './App.css';

const { Content } = Layout;

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout style={{ minHeight: '100vh' }}>
          <Navigation />
          <Content>
            <Routes>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.FOLDER_STRUCTURE} element={<FolderStructurePage />} />
              <Route path={ROUTES.BUILD_TOOLS} element={<BuildToolsPage />} />
              <Route path={ROUTES.ENVIRONMENT} element={<EnvironmentPage />} />
              <Route path={ROUTES.PRODUCTION} element={<ProductionPage />} />
              <Route path={ROUTES.API} element={<ApiPage />} />
            </Routes>
          </Content>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
