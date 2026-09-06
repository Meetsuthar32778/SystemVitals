import {createRoot} from 'react-dom/client';
import {StrictMode} from 'react';
import {BrowserRouter,Router,Routes,Route} from "react-router-dom";

import './index.css'

import App from './App';

createRoot(document.getElementById('root')!).render(  
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App></App>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);