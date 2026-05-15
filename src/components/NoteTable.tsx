import React, { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { deleteNote, setEditingNote ,selectCurrentNotes} from "../redux/NotesSlice";

// interface NoteTableProps {
//     notes: Note[];
//     onDelete: (id: string) => void;    
//     onEdit: (id: string) => void;
// }

const NoteTable: React.FC = React.memo(() => {
    const dispatch = useDispatch();
    //const { notes,currPage,notePerPage} = useSelector((state: RootState) => state.notes);
    // const {currentNotes,delNote,editNote}=useNotes()
    const currentNotes = useSelector(selectCurrentNotes);
    
    return (<>
        <table className="note-table">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Content</th>
                    <th>Create At</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {currentNotes.map((note) => (<tr key={note.id}>
                    <td>{note.title}</td>
                    <td>{note.content}</td>
                    <td>{note.createdAt}</td>
                    <td><button onClick={()=>dispatch(deleteNote(note.id))} className="delete-btn"> Delete</button></td>
                    <td><button onClick={()=>dispatch(setEditingNote(note.id))} className="edit-btn"> Edit</button></td>
                </tr>))}
            </tbody>
        </table>
    </>)
});

export default NoteTable;
