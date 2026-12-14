import styles from "./ReviewCard.module.css";

function ReviewCard({title,rating,comment}){
    const stars="★".repeat(rating)+"☆".repeat(5-rating);

    return(
        <div className={styles.review}>
            <p className={styles.title}>{title} {stars}</p>
            <p>{comment}</p>
        </div>
    )
}

export default ReviewCard;