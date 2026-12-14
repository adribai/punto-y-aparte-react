import styles from "./SearchBar.module.css";
import { useState } from "react";

function SearchBar({onSearch, isLoading=false}){

    const [searchText, setSearchText] = useState("");
    const [searchType, setSearchType] = useState("title");

    function handleSubmit(event){
        event.preventDefault();

        if(isLoading) return;

        onSearch(searchText,searchType);
    }


    return(
        <form id="searchForm" className={styles.form} onSubmit={handleSubmit}>
            <label htmlFor="searchInput">Título, autor o ISBN</label>
            <div className={styles.row}>
                <input 
                    value={searchText} 
                    onChange={event => setSearchText(event.target.value)} 
                    type="search" id="searchInput" name="search"
                    placeholder="Por ejemplo: El principito" autoComplete="off"
                />


                <select 
                    value={searchType}
                    onChange={event => setSearchType(event.target.value)}
                    id="searchType" name="type" aria-label="Buscar por"
                >
                    
                    <option value="title">Por título</option>
                    <option value="author">Por autor</option>
                    <option value="isbn">Por ISBN</option>
                </select>

                <button type="submit" className="button" disabled={isLoading}>{isLoading ? "Buscando..." : "Buscar"}</button>
            </div>
        </form>

    )
}

export default SearchBar;