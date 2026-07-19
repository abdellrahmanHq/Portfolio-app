import React from 'react';
import { NativeRouter, Routes, Route, Navigate } from 'react-router-native';
import Layout from './src/components/Layout';
import HomeScreen from './src/screens/HomeScreen';
import ProjectsScreen from './src/screens/ProjectsScreen';
import ExperienceScreen from './src/screens/ExperienceScreen';
import SkillsScreen from './src/screens/SkillsScreen';
import EducationScreen from './src/screens/EducationScreen';

function App() {
  return (
    <NativeRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/projects" element={<ProjectsScreen />} />
          <Route path="/experience" element={<ExperienceScreen />} />
          <Route path="/skills" element={<SkillsScreen />} />
          <Route path="/education" element={<EducationScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </NativeRouter>
  );
}

export default App;