import OpinionCard from "./OpinionCard";

function Opinions({opinions=[]}){
    return(
        <aside  className="notesbar">
            <h2 id="opinions">Opiniones</h2>

             {opinions.length > 0 ?

                (
                opinions.map(opinion =>(
                <OpinionCard key={opinion.id} user={opinion.user} comment={opinion.comment}/> ))

                ) : (<p>Aún no hay opiniones</p>)
            }

        </aside>
        
    )
}

export default Opinions;