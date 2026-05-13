import React from 'react';
import AddWorkoutForm from './AddWorkoutForm';
 // Assuming this is for trainers
 import WorkoutList from './WorkoutList'; 
 // Trainers can see all workouts
 const TrainerDashboard = () => {    
    return (        
    <div>            
        <h1>Trainer Dashboard</h1>            
        <AddWorkoutForm />            
        <hr style={{ margin: '2rem 0', borderColor: 'var(--border-color)'}} />            
        <WorkoutList />        
        </div>    
        );
    };
    export default TrainerDashboard;