import React, { useState, useEffect } from 'react';
// Assume you have an API function to get all members and workout plans// import { getAllMembers, getAllWorkoutPlans, assignPlanToMember } from '../utils/api';
import './MemberManagement.css';const MemberManagement = () => {    
    // MOCK DATA - Replace with API calls    
    const [members, setMembers] = useState([        
        { id: 101, username: 'JohnDoe' },        
        { id: 102, username: 'JaneSmith' }    
    ]);    
    const [workoutPlans, setWorkoutPlans] = useState([        
        { id: 1, title: 'Full Body Strength' },        
        { id: 2, title: 'Cardio Blast' }    
    ]);    
    const [selectedPlan, setSelectedPlan] = useState('');    
    const [selectedMember, setSelectedMember] = useState(null);    
    const handleAssignPlan = () => {        
        if (!selectedPlan || !selectedMember) {            
            alert('Please select a member and a workout plan.');            
            return;        
        }        
        // API Call: assignPlanToMember(selectedMember.id, selectedPlan);        
        alert(`Assigned "${workoutPlans.find(p => p.id == selectedPlan)?.title}" to ${selectedMember.username}`);        
        setSelectedMember(null); 
        // Close modal/view    
    };   
     return (        <div className="member-management-container">            <h3>Manage Members & Assignments</h3>            <ul className="member-list">                {members.map(member => (                    <li key={member.id}>                        <span>{member.username}</span>                        <button onClick={() => setSelectedMember(member)}>Assign Plan</button>                    </li>                ))}            </ul>            {/* This would typically be a modal */}            {selectedMember && (                <div className="assignment-modal">                    <h4>Assign Plan to {selectedMember.username}</h4>                    <select value={selectedPlan} onChange={(e) => setSelectedPlan(e.target.value)}>                        <option value="">-- Select a Workout Plan --</option>                        {workoutPlans.map(plan => (                            <option key={plan.id} value={plan.id}>{plan.title}</option>                        ))}                    </select>                    <div className="modal-actions">                        <button onClick={handleAssignPlan}>Confirm Assignment</button>                        <button onClick={() => setSelectedMember(null)} className="cancel">Cancel</button>                    </div>                </div>            )}        </div>    );};export default MemberManagement;