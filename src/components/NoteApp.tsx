import React,{useEffect} from "react";
import NoteForm from "./NoteForm"
import NoteTable from "./NoteTable";
import Pagination from "./Pagination";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";


const NoteApp: React.FC = () => {
    const{notes}=useSelector((state:RootState)=>state.notes)
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    },[notes])
    return (<div className="note-app">
        <NoteForm/>
        <NoteTable/>
        <Pagination/>
    </div>)
};

export default NoteApp;