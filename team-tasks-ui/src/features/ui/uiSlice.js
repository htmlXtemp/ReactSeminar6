import { createSelector, createSlice } from '@reduxjs/toolkit'
import { selectUsersItems } from '../users/usersSlice'

const uiSlice = createSlice({
  name: 'ui',
  initialState: { favoriteUserIds: [] },
  reducers: {
    toggleFavorite(state, { payload: id }) {
      const ids = state.favoriteUserIds
      state.favoriteUserIds = ids.includes(id)
        ? ids.filter((value) => value !== id)
        : [...ids, id]
    },
  },
})

export const { toggleFavorite } = uiSlice.actions

export const selectFavoriteUserIds = (state) => state.ui.favoriteUserIds
export const selectFavoriteCount = (state) => state.ui.favoriteUserIds.length

// один selector для списка, профиля и счётчика: везде согласованный результат.
export const selectFavoriteUsers = createSelector(
  [selectUsersItems, selectFavoriteUserIds],
  (users, favoriteIds) =>
    favoriteIds
      .map((id) => users.find((user) => user.id === id))
      .filter(Boolean),
)

export default uiSlice.reducer
