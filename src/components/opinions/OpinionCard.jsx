import styles from "./OpinionCard.module.css";

function OpinionCard({user,comment}){
    return(
        <div className={styles.opinion}>
            <p className={styles.user}>{user}</p>
            <p>{comment}</p>
        </div>
    )
}

export default OpinionCard;