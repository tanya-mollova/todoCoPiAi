import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  view: 'list', // 'list', 'board', 'calendar'
  filterStatus: '',
  filterPriority: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
  searchQuery: '',
  isAddDialogOpen: false,
  isEditDialogOpen: false,
  selectedTaskId: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setView: (state, action) => {
      state.view = action.payload;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },
    setFilterPriority: (state, action) => {
      state.filterPriority = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    openAddDialog: (state) => {
      state.isAddDialogOpen = true;
    },
    closeAddDialog: (state) => {
      state.isAddDialogOpen = false;
    },
    openEditDialog: (state, action) => {
      state.isEditDialogOpen = true;
      state.selectedTaskId = action.payload;
    },
    closeEditDialog: (state) => {
      state.isEditDialogOpen = false;
      state.selectedTaskId = null;
    },
    resetFilters: (state) => {
      state.filterStatus = '';
      state.filterPriority = '';
      state.searchQuery = '';
    },
  },
});

export const {
  setView,
  setFilterStatus,
  setFilterPriority,
  setSortBy,
  setSortOrder,
  setSearchQuery,
  openAddDialog,
  closeAddDialog,
  openEditDialog,
  closeEditDialog,
  resetFilters,
} = uiSlice.actions;

export default uiSlice.reducer;
