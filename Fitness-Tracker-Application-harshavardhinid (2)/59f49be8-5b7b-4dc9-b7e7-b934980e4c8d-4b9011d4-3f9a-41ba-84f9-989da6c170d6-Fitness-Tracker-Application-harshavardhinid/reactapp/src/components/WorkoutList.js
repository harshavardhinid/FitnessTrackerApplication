import React, { useState, useEffect } from 'react';
import { fetchAllWorkouts } from '../utils/api';

const WorkoutList = () => {

    const [workouts, setWorkouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getWorkouts = async () => {
            try {
                setLoading(true);
                const fetchedWorkouts = await fetchAllWorkouts();
                setWorkouts(fetchedWorkouts);
                setError(null);
            }
            catch (err) {
                setError(err.message || 'Network error');
            }
            finally {
                setLoading(false);
            }
        };
        getWorkouts();
    }, []);

    if (loading) {
        return <p data-testid="workout-list-loader">Loading workouts...</p>;
    }
    if (error) {
        return <p data-testid="workout-list-error" style={{ color: 'red' }}>Error: <span>{error}</span></p>;
    }
    if (!workouts || workouts.length === 0) {
        return <p data-testid="workout-list-empty">No workouts added yet.</p>;
    }
    return (
        <div className="card" style={{ padding: '20px' }}>
            <h2>Workout List</h2>
            <table>
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Duration</th>
                        <th>Calories</th>
                        <th>Date</th>
                        <th>Notes</th>
                    </tr>
                </thead>
                <tbody>
                    {workouts.map((workout) => (
                        <tr key={workout.id}>
                            <td>{workout.type}</td>
                            <td>{workout.duration} min</td>
                            <td>{workout.caloriesBurned}</td>
                            <td>{new Date(workout.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                            <td>{workout.notes}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default WorkoutList;

