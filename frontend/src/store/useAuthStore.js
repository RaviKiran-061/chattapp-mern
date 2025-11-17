import { create } from 'zustand';
import { axiosInstance } from '../lib/axios';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

const BASE_URL = import.meta.env.MODE === "development" ? 'http://localhost:5000' : '/';

export const useAuthStore = create((set, get) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    onlineUsers: [],
    totalUser: Number,
    socket: null,

    isCheckingAuth: true,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get('/auth/check');
            set({ authUser: res.data });
            get().connectSocket();
        } catch (error) {
            console.error('Error in checkAuth: ', error);
            set({ authUser: null });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    signup: async (data) => {
        set({ isSigningUp: true });
        try {
            const res = await axiosInstance.post('/auth/signup', data);
            set({ authUser: res.data });
            toast.success('User registered successfully');

            get().connectSocket();
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            set({ isSigningUp: false });
        }
    },

    login: async (data) => {
        set({ isLoggingIn: true });
        try {
            const res = await axiosInstance.post('/auth/login', data);
            set({ authUser: res.data });
            toast.success('logged in successfully')

            get().connectSocket()
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            set({ isLoggingIn: false });
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post('/auth/logout');
            set({ authUser: null });
            toast.success('loggec out successfully');

            get().disconnectSocket();
        } catch (error) {
            toast.error(error.response?.data?.message);
        } 
    },

    updateName: async (data) => {
        try {
           await axiosInstance.put('/auth/update-name', {fullName: data});
            // set({ authUser: res.data });
        } catch (error) {
            console.error('Error updating Name: ', error);
            toast.error('Error updating Name');
        }
    },

    updateProfile: async (data) => {
        set({ isUpdatingProfile: true });
        try {
            const res = await axiosInstance.put('/auth/update-profile', data);
            set({ authUser: res.data });
            toast.success('Profile image updated successfully');
        } catch (error) {
            console.error('Error in updating profile image: ', error);
            toast.error('Error in updating profile image: ', error);
        } finally {
            set({ isUpdatingProfile: false });
        }
    },

    deleteAccount: async () => {
        try {
            await axiosInstance.delete('/auth/delete-account');
            set({ authUser: null });
            toast.success('Account deleted successfully');
        } catch(error) {
            console.error('Error in deleting account.', error);
            toast.error('Error deleting account');
        }
    },

    connectSocket: () => {
        const { authUser } = get();
        if (!authUser || get().socket?.connected) return;

        const socket = io(BASE_URL, {
            query: {
                userId: authUser._id,
            },
        });

        socket.connect();

        set({ socket: socket })

        socket.on('getOnlineUsers', (userIds) => {
            set({ onlineUsers: userIds })
        });
    },

    getTotalUsers: () => {
        const socket = useAuthStore.getState().socket;

        socket.on('stats.totalUsers', (total) => set({ totalUser: total }));
    },

    disconnectSocket: () => {
        if (get().socket?.connected) get().socket.disconnect();
    },

    setAuthUser: (user) => set({ authUser: user }),

}));