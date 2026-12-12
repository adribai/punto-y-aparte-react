function OpinionCard({user,comment}){
    return(
        <div className="opinion">
            <p className="user">{user}</p>
            <p>{comment}</p>
        </div>
    )
}

export default OpinionCard;