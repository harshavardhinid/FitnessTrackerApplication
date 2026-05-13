import React from 'react';
import WorkoutList from './WorkoutList'; 

// Members see their assigned workouts
const MemberDashboard = () => {    
    return (        
    <div>            
        <h1>Member Dashboard</h1>            
        <p>Welcome! Here are your assigned workout plans.</p>            
        {/* In a real app, WorkoutList would be filtered to show only this member's plans */}            
        <WorkoutList />        
        </div>    
        );
    };
    export default MemberDashboard;