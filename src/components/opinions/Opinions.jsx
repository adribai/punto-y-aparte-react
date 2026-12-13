import styles from "./Opinions.module.css";
import OpinionCard from "./OpinionCard";

function Opinions({opinions=[]}){
    return(
        <aside className={styles.opinions}>
            <h2 className={styles.title}>Opiniones</h2>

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