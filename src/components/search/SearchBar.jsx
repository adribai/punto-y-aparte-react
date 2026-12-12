function SearchBar(){
    return(
        <form id="searchForm" className="searchForm">
            <label htmlFor="searchInput">Título, autor o ISBN</label>

            <div className="searchForm__row">
                <input type="search" id="searchInput" name="search"
                    placeholder="Por ejemplo: El principito" autoComplete="off"/>

                <select id="searchType" name="type" aria-label="Buscar por">
                    <option value="title">Por título</option>
                    <option value="author">Por autor</option>
                    <option value="isbn">Por ISBN</option>
                </select>

                <button type="submit" className="button">Buscar</button>
            </div>
        </form>

    )
}

export default SearchBar;