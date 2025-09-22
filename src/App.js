import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import SelectionScreen from './components/selection/SelectionScreen';
import ModernTemplate from './components/templates/ModernTemplate';
import ClassicTemplate from './components/templates/ClassicTemplate';
import ExecutiveTemplate from './components/templates/ExecutiveTemplate';
import LegalTemplate from './components/templates/LegalTemplate';
import EducationalTemplate from './components/templates/EducationalTemplate';
import BackButton from './components/common/BackButton';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPortfolio, setShowPortfolio] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await api.getUsers();
      setUsers(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUserSelect = async (user) => {
    try {
      const userData = await api.getUserById(user.id);
      if (userData.length > 0) {
        setSelectedUser(userData[0]);
      }
    } catch (err) {
      console.error('Error selecting user:', err);
      setError('Failed to fetch user details');
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
  };

  const handleContinue = () => {
    if (selectedUser && selectedTemplate) {
      setShowPortfolio(true);
    }
  };

  const handleBack = () => {
    setShowPortfolio(false);
    setSelectedUser(null);
    setSelectedTemplate(null);
  };

  const renderTemplate = () => {
    if (!selectedUser || !selectedTemplate) return null;

    switch (selectedTemplate) {
      case 'modern':
        return <ModernTemplate user={selectedUser} />;
      case 'classic':
        return <ClassicTemplate user={selectedUser} />;
      case 'executive':
        return <ExecutiveTemplate user={selectedUser} />;
      case 'legal':
        return <LegalTemplate user={selectedUser} />;
      case 'educational':
        return <EducationalTemplate user={selectedUser} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      <BackButton onBack={handleBack} visible={showPortfolio} />
      
      {!showPortfolio ? (
        <SelectionScreen
          users={users}
          loading={loading}
          error={error}
          selectedUser={selectedUser}
          selectedTemplate={selectedTemplate}
          onUserSelect={handleUserSelect}
          onTemplateSelect={handleTemplateSelect}
          onContinue={handleContinue}
          onRetry={loadUsers}
        />
      ) : (
        renderTemplate()
      )}
    </div>
  );
};

export default App;