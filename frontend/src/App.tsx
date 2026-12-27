import './App.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import CostOverview from './components/CostOverview/CostOverview';
import Features from './components/Features/Features';
import Footer from './components/Footer/Footer';
import WorkloadForm from './components/WorkloadForm/WorkloadForm';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Results from './components/Results/Results';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />

        <Routes>
          <Route  
             path='/' 
             element={<>
               <Hero />
               <CostOverview />
               <Features />
             </>} 
           />

           <Route path='/analyze' element={<WorkloadForm />} />
           <Route path='/results/:shareToken' element={<Results />} />
        </Routes>
        
      <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
