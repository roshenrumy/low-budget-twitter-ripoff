import { RequestConfigType } from '../types';

export const REQUEST_CONFIG = {
  loginUser: {
    service: 'user',
    path: '/auth/login',
    method: 'POST',
    successMessage: 'User logged in successfully',
  },
  registerUser: {
    service: 'user',
    path: '/auth/register',
    method: 'POST',
    successMessage: 'User registered successfully',
  },
  refreshSession: {
    service: 'user',
    path: '/auth/refresh',
    method: 'POST',
    successMessage: 'User session refreshed successfully',
  },
  getLoggedInUserDetails: {
    service: 'user',
    path: '/users/me',
    method: 'GET',
    successMessage: 'Logged in user details retrieved successfully',
  },
  followUser: (userPublicId: string): RequestConfigType => ({
    service: 'user',
    path: `/users/${userPublicId}/viewer-follow`,
    method: 'POST',
    successMessage: 'User follow recorded successfully',
  }),
  unfollowUser: (userPublicId: string): RequestConfigType => ({
    service: 'user',
    path: `/users/${userPublicId}/viewer-unfollow`,
    method: 'POST',
    successMessage: 'User unfollow recorded successfully',
  }),
  createTweet: {
    service: 'tweet',
    path: '/tweets',
    method: 'POST',
    successMessage: 'Tweet recorded successfully',
  },
  getFeed: {
    service: 'feed',
    path: '/feed-items',
    method: 'GET',
    successMessage: 'Feed retrieved successfully',
  },
} as const;
