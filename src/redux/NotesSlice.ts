import { Note } from "../types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "./store";
import { stat } from "node:fs";


interface NoteState{
    notes: Note[];
    currPage: number;
    notePerPage: number;
    editingNote: Note | null;
};
const initialState: NoteState = {
    notes: JSON.parse(localStorage.getItem("notes") || "[]"),
    currPage: 1,
    notePerPage: 3,
    editingNote: null
};
const notesSlice = createSlice({
    name: 'notes',
    initialState,
    reducers: {
        addNote: (state,action:PayloadAction<Omit<Note,'id'|'createdAt'>>) => {
            const newNote: Note = {
                ...action.payload,
                id: Date.now().toString(),
                createdAt: new Date().toLocaleDateString()
            };
            state.notes.unshift(newNote);
        },
        upDateNote: (state,action:PayloadAction<Omit<Note,'id'|'createdAt'>>) => {
            if (state.editingNote) {
                const ind = state.notes.findIndex(x => x.id === state.editingNote?.id);
                if (ind !== -1)
                    state.notes[ind] = { ...state.notes[ind], ...action.payload };
                state.editingNote = null;
            }
            
        },
        deleteNote: (state, action: PayloadAction<string>) => {
            state.notes = state.notes.filter(n => n.id !== action.payload);
            // Handle pagination edge case
            const totalPages = Math.ceil(state.notes.length / state.notePerPage);
            if (state.currPage > totalPages && totalPages > 0) {
                state.currPage = totalPages;
            }
        },
        setEditingNote: (state, action: PayloadAction<string | null>) => {
            if (action.payload === null) {
                state.editingNote = null;
            } else {
                state.editingNote = state.notes.find(n => n.id === action.payload) || null;
            }
        },
        setPage: (state, action: PayloadAction<number>) => {
            state.currPage = action.payload;
        }
    }
});

const selecNoteState = (state: RootState) => state.notes;

export const selectCurrentNotes = createSelector([selecNoteState],(noteState) => {
    const { notes, currPage, notePerPage } = noteState;
    const start = (currPage - 1) * notePerPage;
    console.log("from note selector");
    return notes.slice(start, start + notePerPage);
})
export const { addNote, upDateNote, deleteNote, setEditingNote, setPage } = notesSlice.actions;
export default notesSlice.reducer;