import {createAsyncThunk} from '@reduxjs/toolkit';
import {fetchAllusers} from '../../api/index';

export const makeUsersRequest = createAsyncThunk(
  'users/fetchAll',
  async (_, thunkAPI) => {
    try {
      const users = await fetchAllusers();
      return users;
    } catch (err) {
      return thunkAPI.rejectWithValue(err);
    }
  },
);
