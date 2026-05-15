import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { setPage } from "../redux/NotesSlice";

// interface PaginationProps{
//     notesPerPage: number;
//     paginate: (pageNum: number) => void;
//     totalNote: number;
//     currPage: number;
// }
const Pagination: React.FC = React.memo(() => {
    const dispatch = useDispatch();
    const {notePerPage,notes,currPage } = useSelector((state:RootState)=>state.notes);
    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(notes.length / notePerPage); i++) {
        pageNumbers.push(i);
    }
    return (<>
        <nav className="pagination-container">
            <ul className="pagination">
                {pageNumbers.map((number) => (
                    <li key={number} className={`page-item ${currPage === number ? 'active' : ''}`}>
                        <button onClick={() => dispatch(setPage(number))} className="page-link">{number}</button>
                    </li>
                ))}
            </ul>
        </nav>
    </>)
});

export default Pagination;