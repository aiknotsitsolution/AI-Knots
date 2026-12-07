import { createSlice } from "@reduxjs/toolkit";

const VERIFIED_USER_STORAGE_KEY = "aiknots_verified_reader";
const LIKED_IDS_STORAGE_KEY = "aiknots_liked_ids";

function readStorageJson(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorageJson(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode failures
  }
}

const initialState = {
  verifiedReader: readStorageJson(VERIFIED_USER_STORAGE_KEY, null),
  likedIds: readStorageJson(LIKED_IDS_STORAGE_KEY, []),
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setVerifiedReader(state, action) {
      state.verifiedReader = action.payload || null;
      if (state.verifiedReader) {
        writeStorageJson(VERIFIED_USER_STORAGE_KEY, state.verifiedReader);
      } else if (typeof window !== "undefined") {
        try {
          window.localStorage.removeItem(VERIFIED_USER_STORAGE_KEY);
        } catch {
          // ignore
        }
      }
    },
    setItemLiked(state, action) {
      const { id, liked } = action.payload || {};
      if (!id) return;
      const exists = state.likedIds.includes(id);
      if (liked && !exists) {
        state.likedIds.push(id);
      } else if (!liked && exists) {
        state.likedIds = state.likedIds.filter((item) => item !== id);
      }
      writeStorageJson(LIKED_IDS_STORAGE_KEY, state.likedIds);
    },
  },
});

export const { setVerifiedReader, setItemLiked } = preferencesSlice.actions;

export default preferencesSlice.reducer;
