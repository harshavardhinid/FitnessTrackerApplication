
// import axios from 'axios';
// const API_BASE_URL='https://8080-bdddcfcbedeefbdfabafdacd.premiumproject.examly.io/api/workouts'

// const api = axios.create({  
//     baseURL: API_BASE_URL,  headers: {    
//         'Content-Type': 'application/json',  
//     },
// });

// export const getAllPosts = () => api.get('/posts');
// export const getPostById = (id) => api.get(`/posts/${id}`);
// export const createPost = (post) => api.post('/posts', post);
// export const updatePost = (id, post) => api.put(`/posts/${id}`, post);
// export const deletePost = (id) => api.delete(`/posts/${id}`);
// export default api;

import axios from 'axios';
const API_URL = 'https://8080-bdddcfcbedeefbdfabafdacd.premiumproject.examly.io/api/workouts';

export const fetchAllWorkouts = async () => {  
    const response = await axios.get(API_URL);  
    return response.data;};
    export const createWorkout = async (workoutData) => {  
        const response = await axios.post(API_URL, workoutData);  
        return response.data;};
        export const updateWorkout = async (id, workoutData) => {  
            const response = await axios.put(`${API_URL}/${id}`, workoutData);  
            return response.data;};
            export const deleteWorkout = async (id) => {  
                await axios.delete(`${API_URL}/${id}`);
            };
