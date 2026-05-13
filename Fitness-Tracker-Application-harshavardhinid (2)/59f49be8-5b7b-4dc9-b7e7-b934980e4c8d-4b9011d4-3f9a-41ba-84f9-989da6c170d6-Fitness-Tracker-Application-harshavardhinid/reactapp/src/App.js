// // // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // // import './App.css';
// // // // // // // // // // import WorkoutList from './components/WorkoutList';
// // // // // // // // // // import AddWorkoutForm from './components/AddWorkoutForm';

// // // // // // // // // // function App() {
// // // // // // // // // //   const [workoutKey, setWorkoutKey] = useState(0);
// // // // // // // // // //   function handleWorkoutAdded() { setWorkoutKey(k => k + 1); }
// // // // // // // // // //   return (
// // // // // // // // // //     <div className="App" style={{ background: 'var(--bg-gray-50)', minHeight: '100vh', padding: '2rem 0' }}>
// // // // // // // // // //       <main style={{ maxWidth: 700, margin: '0 auto', padding: '1rem' }}>
// // // // // // // // // //         <AddWorkoutForm onWorkoutAdded={handleWorkoutAdded} />
// // // // // // // // // //         <div style={{ height: 32 }} />
// // // // // // // // // //         <WorkoutList key={workoutKey} />
// // // // // // // // // //       </main>
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // }

// // // // // // // // // // export default App;


// // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // import './App.css';
// // // // // // // // // import WorkoutList from './components/WorkoutList';
// // // // // // // // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // // // // // // // import Header from './components/header';
// // // // // // // // // import Footer from './components/footer';
// // // // // // // // // import Navbar from './components/Navbar';
// // // // // // // // // function App() {  
// // // // // // // // //   const [workoutKey, setWorkoutKey] = useState(0);  
// // // // // // // // //   function handleWorkoutAdded()
// // // // // // // // //    {    
// // // // // // // // //     setWorkoutKey(k => k + 1);  
// // // // // // // // //   }  
// // // // // // // // //   return (    
// // // // // // // // //   <div      
// // // // // // // // //   className="App"      
// // // // // // // // //   style={{        
// // // // // // // // //     background: 'var(--bg-gray-50)',        
// // // // // // // // //     minHeight: '100vh',        
// // // // // // // // //     display: 'flex',        
// // // // // // // // //     flexDirection: 'column'      
// // // // // // // // //   }
// // // // // // // // // }   
// // // // // // // // // >      
// // // // // // // // // {/* Header */}      
// // // // // // // // // <Header />      
// // // // // // // // // {/* Navbar */}      
// // // // // // // // // <Navbar />      
// // // // // // // // // {/* Main Content */}      
// // // // // // // // // <main style={{ 
  
// // // // // // // // //   flex: 1, 
// // // // // // // // //   maxWidth: 700, 
// // // // // // // // //   margin: '0 auto', 
// // // // // // // // //   padding: '1rem' 
// // // // // // // // // }
// // // // // // // // // }
// // // // // // // // // >        
// // // // // // // // // <AddWorkoutForm onWorkoutAdded={handleWorkoutAdded} />        
// // // // // // // // // <div style={{ height: 32 }} />        
// // // // // // // // // <WorkoutList key={workoutKey} />      
// // // // // // // // // </main>      
// // // // // // // // // {/* Footer */}      
// // // // // // // // // <Footer />    
// // // // // // // // // </div>  
// // // // // // // // // );
// // // // // // // // // }
// // // // // // // // // export default App;

// // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // import './App.css';
// // // // // // // // import WorkoutList from './components/WorkoutList';
// // // // // // // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // // // // // // import Header from './components/Header';
// // // // // // // // import Footer from './components/Footer';
// // // // // // // // import Navbar from './components/Navbar';
// // // // // // // // function App() {  
// // // // // // // //   const [workouts, setWorkouts] = useState([]);  
    
// // // // // // // //   const fetchWorkouts = async () => {    
// // // // // // // //     const res = await fetch('http://localhost:8080/api/workouts');    
// // // // // // // //     const data = await res.json();    
// // // // // // // //     setWorkouts(data);  };  
// // // // // // // //     useEffect(() => {    
// // // // // // // //       fetchWorkouts();  
    
// // // // // // // //     }, []);  
     
// // // // // // // //     const handleWorkoutAdded = (newWorkout) => {    
// // // // // // // //       setWorkouts([...workouts, newWorkout]);  
// // // // // // // //     };  
// // // // // // // //     return (    
// // // // // // // //     <div className="App" style={{ background: 'var(--bg-gray-50)', minHeight: '100vh' }}>      
// // // // // // // //     <Header />      
// // // // // // // //     <Navbar />      
// // // // // // // //     <main style={{ maxWidth: 700, margin: '0 auto', padding: '1rem' }}>        
// // // // // // // //     {/* Single Add Workout Form */}        
// // // // // // // //     <AddWorkoutForm onWorkoutAdded={handleWorkoutAdded} />        
// // // // // // // //     {/* Workout List Below */}        
// // // // // // // //     <div style={{ marginTop: '2rem' }}>          
// // // // // // // //     <WorkoutList workouts={workouts} />        
// // // // // // // //     </div>      
// // // // // // // //     </main>      
// // // // // // // //     <Footer />    
// // // // // // // //     </div>  
// // // // // // // //     );
// // // // // // // //   }
// // // // // // // //   export default App;


// // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // // // // // // import WorkoutList from './components/WorkoutList';
// // // // // // // // import { fetchAllWorkouts } from './utils/api';


// // // // // // // // const App = () => {  
// // // // // // // //   const [workouts, setWorkouts] = useState([]);  
// // // // // // // //   const loadWorkouts = async () => {    
// // // // // // // //     try {      
// // // // // // // //       const data = await fetchAllWorkouts();      
// // // // // // // //       setWorkouts(data);    
// // // // // // // //     } 
// // // // // // // //     catch (error) {      
// // // // // // // //       console.error('Error loading workouts:', error);    
// // // // // // // //     }  
// // // // // // // //   };  
// // // // // // // //   useEffect(() => {    
// // // // // // // //     loadWorkouts();  
// // // // // // // //   }, []);  
// // // // // // // //   return (    
// // // // // // // //   <div className="container">      
// // // // // // // //   {/* Pass the correct function here */}      
// // // // // // // //   <AddWorkoutForm onWorkoutAdded={loadWorkouts} />      
  
// // // // // // // //   {/* Pass workouts list to the WorkoutList component */}      
// // // // // // // //   <WorkoutList workouts={workouts} onDelete={loadWorkouts} />    
// // // // // // // //   </div> 
// // // // // // // //    );
// // // // // // // //   };
// // // // // // // //   export default App;

// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // // // // import WorkoutList from './components/WorkoutList';
// // // // // // import Navbar from './components/Navbar';
// // // // // // import Footer from './components/Footer';
// // // // // // import { fetchAllWorkouts } from './utils/api';
// // // // // // const App = () => {  
// // // // // //   const [workouts, setWorkouts] = useState([]);  
// // // // // //   const loadWorkouts = async () => {    
// // // // // //     try {      
// // // // // //       const data = await fetchAllWorkouts();      
// // // // // //       setWorkouts(data);    
// // // // // //     } 
// // // // // //     catch (error) {      
// // // // // //       console.error('Error loading workouts:', error);    
// // // // // //     }  
// // // // // //   };  
// // // // // //   useEffect(() => {    
// // // // // //     loadWorkouts();  
// // // // // //   }, []);  
// // // // // //   return (    
// // // // // //   <div className="app-wrapper">      
// // // // // //   {/* Navbar at the top */}      
// // // // // //   <Navbar />      
// // // // // //   {/* Main content */}      
// // // // // //   <main className="container" style={{ padding: '20px', minHeight: '80vh' }}>        
// // // // // //   {/* Form for adding workouts */}        
// // // // // //   <AddWorkoutForm onWorkoutAdded={loadWorkouts} />        
// // // // // //   {/* List of workouts */}        
// // // // // //   <WorkoutList workouts={workouts} onDelete={loadWorkouts} />      
// // // // // //   </main>      
// // // // // //   {/* Footer at the bottom */}      
// // // // // //   <Footer />    
// // // // // //   </div>  
// // // // // //   );
// // // // // // };
// // // // // // export default App;


// // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // // // // // import WorkoutList from './components/WorkoutList';
// // // // // // // import { fetchAllWorkouts } from './utils/api';
// // // // // // // import Navbar from './components/Navbar';
// // // // // // //  import Footer from './components/Footer';

// // // // // // // const App = () => {  
// // // // // // //   const [workouts, setWorkouts] = useState([]);  
 
// // // // // // //   const loadWorkouts = async () => {    
// // // // // // //     try {     
// // // // // // //        const data = await fetchAllWorkouts();      
// // // // // // //        setWorkouts(data);    
// // // // // // //       } 
// // // // // // //       catch (error) {      
// // // // // // //         console.error('Error loading workouts:', error);    
// // // // // // //       }  
// // // // // // //     };  
// // // // // // //     useEffect(() => {    
// // // // // // //       loadWorkouts();  
// // // // // // //     }, []);  
// // // // // // //     return (    
// // // // // // //     <div className="container">      
// // // // // // //     <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Workout App</h1>      
// // // // // // //     {/* Add Workout Form */}      
// // // // // // //     <AddWorkoutForm onWorkoutAdded={loadWorkouts} />      
// // // // // // //     {/* List of Added Workouts */}      
// // // // // // //     <WorkoutList workouts={workouts} onDelete={loadWorkouts} />    
// // // // // // //     </div>  
// // // // // // //     );
// // // // // // //   };
// // // // // // //   export default App; 


// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // // // // import WorkoutList from './components/WorkoutList';
// // // // // // import { fetchAllWorkouts } from './utils/api';

// // // // // // const App = () => {    const [workouts, setWorkouts] = useState([]);    const [loading, setLoading] = useState(true);    const [error, setError] = useState(null);    const getWorkouts = async () => {        try {            setLoading(true);            const fetchedWorkouts = await fetchAllWorkouts();            setWorkouts(fetchedWorkouts);            setError(null);        } catch (err) {            setError(err.message || 'Failed to fetch workouts.');        } finally {            setLoading(false);        }    };    useEffect(() => {        getWorkouts();    }, []);    return (        <div className="App" style={{ padding: '20px' }}>            <AddWorkoutForm onWorkoutAdded={getWorkouts} />            <WorkoutList workouts={workouts} loading={loading} error={error} />        </div>    );};export default App;

// // // // // import React, { useState, useEffect } from 'react';
// // // // // import Header from './components/Header';
// // // // // import Navbar from './components/Navbar';
// // // // // import Footer from './components/Footer';
// // // // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // // // import WorkoutList from './components/WorkoutList';
// // // // // import { fetchAllWorkouts } from './utils/api';
// // // // // const App = () => {    
// // // // //     const [workouts, setWorkouts] = useState([]);    
// // // // //     const [loading, setLoading] = useState(true);    
// // // // //     const [error, setError] = useState(null);    
// // // // //     const getWorkouts = async () => {        
// // // // //         try {            
// // // // //             setLoading(true);            
// // // // //             const fetchedWorkouts = await fetchAllWorkouts();            
// // // // //             setWorkouts(fetchedWorkouts);            
// // // // //             setError(null);        
// // // // //         } 
// // // // //         catch (err) {            
// // // // //             setError(err.message || 'Failed to fetch workouts.');        
// // // // //         } 
// // // // //         finally {            
// // // // //             setLoading(false);        
// // // // //         }    
// // // // //     };    
// // // // //     useEffect(() => {        
// // // // //         getWorkouts();    
// // // // //     }, []);    
// // // // //     return (                
// // // // //         <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>            
// // // // //         <Header />            
// // // // //         <Navbar />            
// // // // //         {/* Main content area */}            
// // // // //         <main style={{ padding: '20px', flex: '1' }}>                
// // // // //         <AddWorkoutForm onWorkoutAdded={getWorkouts} />                
// // // // //         <WorkoutList workouts={workouts} loading={loading} error={error} />            
// // // // //         </main>            
// // // // //         <Footer />        
// // // // //         </div>    
// // // // //         );
// // // // //     };
// // // // //     export default App;


// // // // import React from 'react';
// // // // import { BrowserRouter as Router } from 'react-router-dom';
// // // // import { AuthProvider } from './contexts/AuthContext';
// // // // import AppRoutes from './components/AppRoutes';
// // // // import Navbar from './components/Navbar';import Footer from './components/Footer';import './App.css';function App() {  return (    <AuthProvider>      <Router>        <div className="app-container">          <Navbar />          <main className="main-content">            <AppRoutes />          </main>          <Footer />        </div>      </Router>    </AuthProvider>  );}export default App;


// // // import React from 'react';// Make sure to install react-router-dom: npm install react-router-domimport { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// // // import Header from './components/Header';
// // // import Navbar from './components/Navbar';
// // // import Footer from './components/Footer';
// // // import AddWorkoutForm from './components/AddWorkoutForm';
// // // import WorkoutList from './components/WorkoutList';
// // // import './App.css';
// // //  // Your main stylesheet
// // //  const App = () => {    
// // //     return (        <Router>            <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>                <Navbar />                <Header />                <main className="main-content" style={{ flex: '1' }}>                    <Routes>                        {/* Route for the Homepage */}                        <Route path="/" element={<WorkoutList />} />                        {/* Route for the Add Workout page */}                        <Route path="/add" element={<AddWorkoutForm />} />                    </Routes>                </main>                <Footer />            </div>        </Router>    );};export default App;

// // import React from 'react';
// // // FIXED: Added the missing import for the Routerimport { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// // import Header from './components/Header';

// // import Navbar from './components/Navbar';
// // import Footer from './components/Footer';
// // import AddWorkoutForm from './components/AddWorkoutForm';
// // import WorkoutList from './components/WorkoutList';
// // import './App.css'; 
// // // Your main stylesheet
// // const App = () => {    
// //     return (        <Router>            <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>                <Navbar />                <Header />                <main className="main-content" style={{ flex: '1' }}>                    <Routes>                        {/* Route for the Homepage */}                        <Route path="/" element={<WorkoutList />} />                        {/* Route for the Add Workout page */}                        <Route path="/add" element={<AddWorkoutForm />} />                    </Routes>                </main>                <Footer />            </div>        </Router>    );};export default App;

// import React, { useState } from 'react';
// // REMOVED: All imports from 'react-router-dom'
// import Header from './components/Header';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import AddWorkoutForm from './components/AddWorkoutForm';
// import WorkoutList from './components/WorkoutList';
// import './App.css'; 
// // Your main stylesheet
// const App = () => {    
//     // ADDED: State to manage which page is currently visible    
//     const [currentPage, setCurrentPage] = useState('home'); 
//     // 'home' or 'add'    \
//     // ADDED: Function to change the page    
//     const navigate = (page) => {        
//         setCurrentPage(page);    
//     };    
//     return (       
//          // REMOVED: <Router> component        
//          <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>            
//          {/* MODIFIED: Pass the navigate function to the Navbar */}            
//          <Navbar navigate={navigate} />            
//          <Header />            
//          <main className="main-content" style={{ flex: '1' }}>                
//          {/* REMOVED: <Routes> and <Route> components.                  
//          ADDED: Conditional rendering based on the currentPage state.                
//          */}                
//          {currentPage === 'home' && <WorkoutList />}                
//          {currentPage === 'add' && <AddWorkoutForm onWorkoutAdded={() => navigate('home')} />}            
//          </main>            <Footer />        </div>    );};export default App;


// =============== FILE: src/App.js ===============
import React, { useState } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AddWorkoutForm from './components/AddWorkoutForm';
import WorkoutList from './components/WorkoutList';
import Login from './components/Login'; 
// You will need to create this component
import './App.css'; 
const App = () => {    
    // State to manage if a user is logged in    
    const [user, setUser] = useState(null);    
     // State to manage the page for logged-in users    
     const [currentPage, setCurrentPage] = useState('home');     
     // Mock login function    
     const handleLogin = (username) => {        
        setUser({ username }); 
        // In a real app, this would be a full user object    
    };    
    // Logout function    
    const handleLogout = () => {        
        setUser(null);        
        
        setCurrentPage('home'); 
        // Reset to home page on logout    
    };    
    const navigate = (page) => {        
        setCurrentPage(page);    
    };    
    // If no user is logged in, show only the Login page    
    if (!user) {        
        return <Login onLogin={handleLogin} />;    
    }    
    // If a user IS logged in, show the main application    
    return (        
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>            <Navbar navigate={navigate} user={user} onLogout={handleLogout} />            <Header />            <main className="main-content" style={{ flex: '1' }}>                {currentPage === 'home' && <WorkoutList />}                {currentPage === 'add' && <AddWorkoutForm onWorkoutAdded={() => navigate('home')} />}            </main>            <Footer />        </div>    );};export default App;