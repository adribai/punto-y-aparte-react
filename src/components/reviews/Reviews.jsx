import ReviewCard from "./ReviewCard";

function Reviews({reviews= []}) {
    return (
        <section className="section opinions">
            <h2>Mis reseñas</h2>

            {reviews.length > 0 ?
                (
                reviews.map(review=>(
                <ReviewCard key={review.id} title={review.title} rating={review.rating} comment={review.comment}/>))
                ) : (<p>Aún no hay reseñas</p>)
            }

        </section>
    )
}

export default Reviews;