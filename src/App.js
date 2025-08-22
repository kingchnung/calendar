

import './App.css';
import Edit from './pages/Edit';
import Main from './pages/Main';
import {  Routes, Route} from 'react-router-dom';
import { ScheduleProvider } from './contexts/ScheduleContext';


const App=()=>{
  
  return(
    
      <ScheduleProvider>
       
          <Routes>
            <Route path="/" element={<Main />} />
           <Route path="/edit/:year/:month/:day" element={<Edit />} />
        </Routes>
     
      </ScheduleProvider>
   
  );
};


export default App;
