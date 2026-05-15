import { Note } from "../types";
import React,{createContext,useEffect,useCallback,useState,useMemo, useContext} from "react";
interface NoteContextProps{
    notes: Note[];
    currPage: number;
    currentNotes: Note[];
    editingNote: Note | null;
    notePerPage: number;
    handleNote: (noteData: Omit<Note, 'id' | 'createdAt'>) => void;
    delNote: (id: string) => void;
    editNote: (id: string) => void;
    paginate: (pageNum: number) => void;
}

const NotesContext = createContext<NoteContextProps | undefined>(undefined);

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notes, setNotes] = useState<Note[]>(() => {
        const savedNotes = localStorage.getItem("notes");
        return savedNotes ? JSON.parse(savedNotes) : [];
    });
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [currPage, setCurrPage] = useState(1);
    const notePerPage = 3;
    const currentNotes = useMemo(() => {
        const start = (currPage - 1) * notePerPage;
        return notes.slice(start, start + notePerPage);
    }, [notes, currPage]);
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);
        
    
    const paginate = useCallback((pageNum: number) => { setCurrPage(pageNum) }, [currPage, notes]);
        
    const handleNote = useCallback((noteData: Omit<Note, 'id' | 'createdAt'>) => {
        if (editingNote) {
            setNotes(prev => prev.map(x => x.id === editingNote.id ? { ...x, ...noteData } : x));
            setEditingNote(null);
        }
        else {
            const newNote: Note = {
                ...noteData,
                id: Date.now().toString(),
                createdAt: new Date().toLocaleDateString()
            }
            setNotes((prevNotes) => [newNote, ...prevNotes]);
        }
    }, [currPage, notes]);
        
    const delNote = useCallback((id: string) => {
        setNotes(prev => {
            const updatedNode = prev.filter(x => x.id !== id);
            let totalN = Math.ceil(updatedNode.length / notePerPage);
            if (currPage > totalN && totalN > 0)
                setCurrPage(totalN);
            return updatedNode;
        });
        setEditingNote(null);
    }, [currPage]);
        
    const editNote = useCallback((id: string) => {
        let note = notes.find(x => x.id === id);
        if (note !== undefined)
            setEditingNote(note);
    }, [currPage, notes]);
    
    const value = {
        notes,
        currPage,
        currentNotes,
        editingNote,
        notePerPage,
        handleNote,
        delNote,
        editNote,
        paginate
    };
    return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
};

export const useNotes = () => {
    const context = useContext(NotesContext);
    if (!context)
        throw new Error("useNotes must be used within NotesProvider");
    return context;
}