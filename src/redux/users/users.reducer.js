import {createSlice} from '@reduxjs/toolkit';
import {makeUsersRequest} from './users.action';

const INITIAL_STATE = {
  isLoading: false,
  users: [],
  favourites: [],
  error: null,
};

const authSlice = createSlice({
  name: 'users',
  initialState: INITIAL_STATE,
  reducers: {
    toggleFavourite: (state, action) => {
      const userId = action.payload;
      const index = state?.favourites?.indexOf(userId);
      if (index >= 0) {
        state?.favourites?.splice(index, 1);
      } else {
        state?.favourites?.push(userId);
      }
    },
    addFavorite: (state, action) => {
      const userId = action.payload;
      if (!state.favourites.includes(userId)) {
        state.favourites.push(userId);
      }
    },
    removeFavorite: (state, action) => {
      const userId = action.payload;
      const index = state.favourites.indexOf(userId);
      if (index >= 0) {
        state.favourites.splice(index, 1);
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(makeUsersRequest.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(makeUsersRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
        state.error = null;
      })
      .addCase(makeUsersRequest.rejected, (state, action) => {
        state.isLoading = false;
      });
  },
});

export const {toggleFavourite, addFavorite, removeFavorite} = authSlice.actions;

export default authSlice.reducer;
