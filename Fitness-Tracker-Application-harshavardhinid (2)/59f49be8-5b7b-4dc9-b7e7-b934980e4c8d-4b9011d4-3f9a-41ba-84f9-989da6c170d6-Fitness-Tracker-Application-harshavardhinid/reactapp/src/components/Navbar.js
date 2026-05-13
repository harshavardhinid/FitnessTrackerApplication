// // // // import React from "react";
// // // // //import { Navbar, Nav, Container } from "react-bootstrap";
// // // // import { Link } from "react-router-dom";
// // // // function AppNavbar() {  
// // // //     return (    
// // // //     <Navbar bg="dark" variant="dark" expand="lg" sticky="top">      
// // // //     <Container>        
// // // //         <Navbar.Brand as={Link} to="/">Fitness Tracker</Navbar.Brand>        
// // // //         <Navbar.Toggle aria-controls="basic-navbar-nav" />        
// // // //         <Navbar.Collapse id="basic-navbar-nav">          
// // // //         <Nav className="ms-auto">            
// // // //         <Nav.Link as={Link} to="/">Home</Nav.Link>            
// // // //         <Nav.Link as={Link} to="/workouts">Workouts</Nav.Link>            
// // // //         <Nav.Link as={Link} to="/add">Add Workout</Nav.Link>            
// // // //         <Nav.Link as={Link} to="/about">About</Nav.Link>          
// // // //         </Nav>        
// // // //         </Navbar.Collapse>      
// // // //         </Container>    
// // // //         </Navbar>  
// // // //         );
// // // //     }
// // // //     export default AppNavbar;

// // // import React from 'react';
// // // function AppNavbar() {  
// // //     return (    
// // //     <nav className="navbar navbar-expand-lg navbar-dark bg-dark">      
// // //     <div className="container-fluid">        
// // //     <a className="navbar-brand" href="/">WorkoutApp</a>        
// // //     <button          
// // //     className="navbar-toggler"          
// // //     type="button"          
// // //     data-bs-toggle="collapse"          
// // //     data-bs-target="#navbarNav"        
// // //     >          
// // //     <span className="navbar-toggler-icon"></span>        
// // //     </button>        
// // //     <div className="collapse navbar-collapse" id="navbarNav">          
// // //     <ul className="navbar-nav ms-auto">            
// // //     <li className="nav-item">              
// // //     <a className="nav-link" href="/">Home</a>            
// // //     </li>            
// // //     <li className="nav-item">              
// // //     <a className="nav-link" href="/add">Add Workout</a>            
// // //     </li>          
// // //     </ul>        
// // //     </div>      
// // //     </div>    
// // //     </nav>  
// // //     );
// // // }
// // // export default AppNavbar;

// // import React from 'react';
// // // Use NavLink for navigation to get active link stylingimport { NavLink } from 'react-router-dom';
// // import './Navbar.css';
// //  // Your navbar stylesheet
// //  function AppNavbar() {    
// //     return (       
// //          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">            
// //          <div className="container-fluid">                
// //          <NavLink className="navbar-brand" to="/">WorkoutApp</NavLink>                
// //          <button                    
// //          className="navbar-toggler"                    
// //          type="button"                    
// //          data-bs-toggle="collapse"                    
// //          data-bs-target="#navbarNav"               
// //           >                    
// //           <span className="navbar-toggler-icon"></span>                
// //           </button>               
// //            <div className="collapse navbar-collapse" id="navbarNav">                    
// //            <ul className="navbar-nav ms-auto">                        
// //            <li className="nav-item">                            
// //            {/* This is now the link to your Homepage */}                            
// //            <NavLink className="nav-link" to="/">Home</NavLink>                        
// //            </li>                        
// //            <li className="nav-item">                            
// //            {/* This is now the link to your Add Workout page */}                            
// //            <NavLink className="nav-link" to="/add">Add Workout</NavLink>                        
// //            </li>                    
// //            </ul>                
// //            </div>            
           
// //            </div>        
// //            </nav>    
// //            );
// //         }
// //         export default AppNavbar;


// import React from 'react';
// // REMOVED: NavLink import
// import './Navbar.css';
//  // Your navbar stylesheet// MODIFIED: Navbar now receives the 'navigate' function as a prop
//  function AppNavbar({ navigate }) {    
//     return (       
//          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">            <div className="container-fluid">                {/* MODIFIED: Use a button with an onClick handler */}                <button className="navbar-brand-button" onClick={() => navigate('home')}>WorkoutApp</button>                <button                    className="navbar-toggler"                    type="button"                    data-bs-toggle="collapse"                    data-bs-target="#navbarNav"                >                    <span className="navbar-toggler-icon"></span>                </button>                <div className="collapse navbar-collapse" id="navbarNav">                    <ul className="navbar-nav ms-auto">                        <li className="nav-item">                            {/* MODIFIED: Use a button with an onClick handler */}                            <button className="nav-link-button" onClick={() => navigate('home')}>Home</button>                        </li>                        <li className="nav-item">                            {/* MODIFIED: Use a button with an onClick handler */}                            <button className="nav-link-button" onClick={() => navigate('add')}>Add Workout</button>                        </li>                    </ul>                </div>            </div>        </nav>    
//          );
//         }
//         // You might need to add some basic styling for the new buttons in Navbar.css// For example:// .navbar-brand-button, .nav-link-button {//   background: none;//   border: none;//   color: white;//   cursor: pointer;//   padding: 0;//   font-size: 1rem;// }// .navbar-brand-button { font-size: 1.25rem; font-weight: bold; }
//         export default AppNavbar;


import React from 'react';
import './Navbar.css';
// MODIFIED: Navbar now receives user and onLogout props
function AppNavbar({ navigate, user, onLogout }) {    
    return (        
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">            
    <div className="container-fluid">                
    <button className="navbar-brand-button" onClick={() => navigate('home')}>WorkoutApp</button>                
    <button                    
    className="navbar-toggler"                    
    type="button"                    
    data-bs-toggle="collapse"                    
    data-bs-target="#navbarNav"                
    >                    
    <span className="navbar-toggler-icon"></span>                
    </button>                
    <div className="collapse navbar-collapse" id="navbarNav">                    
    <ul className="navbar-nav ms-auto">                        
    {/* MODIFIED: Show different links based on login state */}                        
    {user ? (                            
    <>                                
    <li className="nav-item">                                    
    <span style={{ color: 'white', marginRight: '1rem' }}>Welcome, {user.username}</span>                                
    </li>                                
    <li className="nav-item">                                    
    <button className="nav-link-button" onClick={() => navigate('home')}>Home</button>                                
    
    </li>                                
    <li className="nav-item">                                    
    <button className="nav-link-button" onClick={() => navigate('add')}>Add Workout</button>                                
    </li>                                
    <li className="nav-item">                                    
    <button className="nav-link-button" onClick={onLogout}>Logout</button>                                
    </li>                            
    </>                        
    ) : (                            
        // This part won't be visible in the current setup, but is good practice                            
        <li className="nav-item">                                
        <span style={{ color: 'white' }}>Please Login</span>                            
        
        </li>                        
        )}                    
        </ul>                </div>            </div>        </nav>    );}export default AppNavbar;