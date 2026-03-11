import axios, { AxiosError } from 'axios';
import { getToken } from './auth';

export interface AuthUser {
  id: string;
  username: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface Post {
  _id: string;
  userId: string;
  content: string;
  createdAt: string;
}

export interface Profile {
  _id?: string;
  userId: string;
  bio?: string;
  skills: string[];
  github?: string;
  avatarUrl?: string;
  createdAt?: string;
}

export interface Notification {
  _id: string;
  userId: string;
  type?: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ChatMessage {
  _id?: string;
  senderId: string;
  receiverId: string;
  message: string;
  createdAt?: string;
}

const client = axios.create({ timeout: 12000 });

client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return axiosError.response?.data?.message || axiosError.message;
  }
  return error instanceof Error ? error.message : 'Something went wrong';
};

const base = {
  auth: 'http://localhost:5001/api/auth',
  profile: 'http://localhost:5002/api/profile',
  posts: 'http://localhost:5003/api/posts',
  notifications: 'http://localhost:5005/api/notifications',
  chat: 'http://localhost:5006/api/chat'
};

export const api = {
  auth: {
    login: async (payload: { email: string; password: string }) => (await client.post<AuthResponse>(`${base.auth}/login`, payload)).data,
    register: async (payload: { username: string; email: string; password: string }) =>
      (await client.post<AuthResponse>(`${base.auth}/register`, payload)).data,
    me: async () => (await client.get<AuthUser>(`${base.auth}/me`)).data
  },
  posts: {
    list: async () => (await client.get<Post[]>(base.posts)).data,
    create: async (content: string) => (await client.post<Post>(base.posts, { content })).data
  },
  profiles: {
    me: async () => (await client.get<Profile>(`${base.profile}/me`)).data,
    byUserId: async (userId: string) => (await client.get<Profile>(`${base.profile}/${userId}`)).data,
    save: async (payload: { bio: string; skills: string[]; github?: string; avatarUrl?: string }) =>
      (await client.post<Profile>(base.profile, payload)).data
  },
  notifications: {
    list: async () => (await client.get<Notification[]>(base.notifications)).data,
    markRead: async (id: string) => (await client.patch<Notification>(`${base.notifications}/${id}/read`)).data
  },
  chat: {
    history: async (peerId: string) => (await client.get<ChatMessage[]>(`${base.chat}/history/${peerId}`)).data
  }
};

export default client;
