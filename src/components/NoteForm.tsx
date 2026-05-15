import React, { useState,useEffect } from "react";
import { Note } from "../types";
import { useNotes } from "../context/NoteContext";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { addNote, upDateNote } from "../redux/NotesSlice";
// interface NoteFormProps {
//     onAddNote: (note: Omit<Note, 'id' | 'createdAt'>) => void;
//     note: Note|null;
// }

const NoteForm: React.FC = React.memo(() => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [buttonText, setButtonText] = useState("Add Note");
    const dispatch = useDispatch();
    const {editingNote } = useSelector((state: RootState) => state.notes);
    //const {editingNote,handleNote } = useNotes();
    useEffect(() => {
        if (editingNote) {
            setTitle(editingNote.title);
            setContent(editingNote.content);
            setButtonText("Update Note")
        } else {            
            setTitle("");
            setContent("");
            setButtonText("Add Note")
        }
        
    },[editingNote])

    const handleSumbit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;
        if (editingNote)
            dispatch(upDateNote({ title, content }));
        else
            dispatch(addNote({ title, content }));
        setTitle("");
        setContent("");
    }
    return (
        <form onSubmit={handleSumbit} className="note-form">
            <input
                type="text"
                placeholder="Enter Title"
                value={title}
                onChange={(e) => { setTitle(e.target.value) }}
            />
            <textarea
                placeholder="description"
                value={content}
                onChange={(e) => { setContent(e.target.value) }}
            />
            
            <button type="submit">{buttonText}</button>
        </form>
    )
});

export default NoteForm;