import React, { useState } from 'react';
import { createWorkout } from '../utils/api';
const AddWorkoutForm = ({ onWorkoutAdded }) => {
    const [type, setType] = useState('');
    const [duration, setDuration] = useState('');
    const [caloriesBurned, setCaloriesBurned] = useState('');
    const [date, setDate] = useState('');
    const [notes, setNotes] = useState('');
    const [formError, setFormError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [success, setSuccess] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setFieldErrors({});
        setSuccess('');

        const errors = {};
        if (!type) {
            errors.type = 'type must not be empty';
        }
        if (!duration || Number(duration) <= 0) {
            errors.duration = 'duration must be greater than 0';
        }
        if (caloriesBurned === '' || Number(caloriesBurned) < 0) {
            errors.caloriesBurned = 'calories burned must be greater than or equal to 0';
        }
        if (!date) {
            errors.date = 'date must not be null';
        }
        else {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate > today) {
                errors.date = 'date must not be a future date';
            }
        }
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }
        try {
            const newWorkout = {
                type,
                duration: Number(duration),
                caloriesBurned: Number(caloriesBurned),
                date,
                notes
            };
            await createWorkout(newWorkout);
            if (onWorkoutAdded) {
                onWorkoutAdded();
            }
            setType('');
            setDuration('');
            setCaloriesBurned('');
            setDate('');
            setNotes('');
            setSuccess('workout added successfully');
        }
        catch (err) {
            console.log('--- ERROR OBJECT START ---\n', JSON.stringify(err, null, 2), '\n--- ERROR OBJECT END ---');


            const responseData = err.response?.data;
            setFieldErrors({});


            if (responseData && responseData.errors) {
                setFormError(responseData.message || "Please fix the errors below.");
                setFieldErrors(responseData.errors);
            }

            else if (responseData && responseData.message) {
                setFormError(responseData.message);
            }

            else {
                setFormError(err.message || "An unexpected error occurred.");
            }
        }
    };

    return (
        <div className="add-workout-form" style={{ marginBottom: '20px' }}>
            <h2>Add Workout</h2>
            <form onSubmit={handleSubmit}>
                {/* Input fields remain unchanged... */}
                <div>
                    <label htmlFor="type-input">Workout Type</label><br />
                    <input id="type-input" data-testid="type-input" type="text" placeholder="Enter workout type" value={type} onChange={(e) => setType(e.target.value)} />
                    {fieldErrors.type && <p data-testid="type-error" style={{ color: 'red' }}>{fieldErrors.type}</p>}
                </div>
                <div>
                    <label htmlFor="duration-input">Duration (minutes)</label><br />
                    <input id="duration-input" data-testid="duration-input" type="number" placeholder="Enter duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
                    {fieldErrors.duration && <p data-testid="duration-error" style={{ color: 'red' }}>{fieldErrors.duration}</p>}
                </div>
                <div>
                    <label htmlFor="caloriesBurned-input">Calories Burned</label><br />
                    <input id="caloriesBurned-input" data-testid="caloriesBurned-input" type="number" placeholder="Enter calories burned" value={caloriesBurned} onChange={(e) => setCaloriesBurned(e.target.value)} />
                    {fieldErrors.caloriesBurned && <p data-testid="caloriesBurned-error" style={{ color: 'red' }}>{fieldErrors.caloriesBurned}</p>}
                </div>
                <div>
                    <label htmlFor="date-input">Date</label><br />
                    <input id="date-input" data-testid="date-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                    {fieldErrors.date && <p data-testid="date-error" style={{ color: 'red' }}>{fieldErrors.date}</p>}
                </div>
                <div>
                    <label htmlFor="notes-input">Notes</label><br />
                    <input id="notes-input" data-testid="notes-input" type="text" placeholder="Enter notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
                </div>
                <button data-testid="add-button" type="submit">Add Workout</button>
            </form>
            {formError && <p data-testid="form-error" style={{ color: 'red', marginTop: '10px' }}>{formError}</p>}
            {success && <p style={{ color: 'green', marginTop: '10px' }}>{success}</p>}
        </div>
    );
};
export default AddWorkoutForm;

