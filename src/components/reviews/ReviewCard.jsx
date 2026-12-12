function ReviewCard({title,rating,comment}){
    const stars="★".repeat(rating)+"☆".repeat(5-rating);

    return(
        <div className="opinion">
            <p className="user">{title} {stars}</p>
            <p>{comment}</p>
        </div>
    )
}

export default ReviewCard;