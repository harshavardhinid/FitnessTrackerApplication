import React, { useState, useEffect } from 'react';
// import { getMyAssignedPlans, updateMyProgress } from '../utils/api';
import './AssignedWorkouts.css';
const ProgressBar = ({ percentage }) => (    
<div className="progress-bar-container">        
<div className="progress-bar-fill" style={{ width: `${percentage}%` }}>            
{percentage > 10 && `${percentage}%`}        
</div>    
</div>);
const AssignedWorkouts = () => {    
    // MOCK DATA - Replace with API call    
    const [assignedPlans, setAssignedPlans] = useState([        
        { progressId: 1, workoutPlan: { title: 'Full Body Strength' }, completionPercentage: 25 
    },        
    { progressId: 2, workoutPlan: { title: 'Cardio Blast' }, completionPercentage: 80 },    
]);    
const handleUpdateProgress = (progressId, currentPercentage) => {        
    const newPercentage = prompt("Update your completion percentage:", currentPercentage);        
    if (newPercentage !== null && !isNaN(newPercentage)) {            
        const updatedValue = Math.min(100, Math.max(0, parseInt(newPercentage)));            
        // API Call: updateMyProgress(progressId, updatedValue);            
        setAssignedPlans(plans => plans.map(p =>                 
            p.progressId === progressId ? { ...p, completionPercentage: updatedValue } : p            ));        }    };    return (        <div className="assigned-workouts-container">            <h3>My Assigned Plans</h3>            {assignedPlans.map(plan => (                <div key={plan.progressId} className="assigned-plan-card">                    <h4>{plan.workoutPlan.title}</h4>                    <ProgressBar percentage={plan.completionPercentage} />                    <button onClick={() => handleUpdateProgress(plan.progressId, plan.completionPercentage)}>                        Update Progress                    </button>                </div>            ))}        </div>    );};export default AssignedWorkouts;