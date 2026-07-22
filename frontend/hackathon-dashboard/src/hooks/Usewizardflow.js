import { useState } from 'react';
 
export const useWizardFlow = () => {
  const [step, setStep] = useState('welcome'); // welcome | upload | name | playground
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dashboardName, setDashboardName] = useState('');
 
  const goToUpload = () => setStep('upload');
  const goToWelcome = () => setStep('welcome');
 
  const selectFile = (file) => {
    setUploadedFile(file);
    setStep('name');
  };
 
  const confirmName = (name) => {
    setDashboardName(name);
    setStep('playground');
  };
 
  const changeFile = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setStep('upload');
    setUploadedFile(null);
  };
 
  return {
    step, uploadedFile, dashboardName,
    goToUpload, goToWelcome, selectFile, confirmName, changeFile,
  };
};