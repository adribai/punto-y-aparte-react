function UserProfile({user}){
    return(
        <div className="profile">
            <div className="profile__img">{user.initials}</div>
            <h2>{user.name}</h2>
            <p>@{user.username}</p>
            <p>{user.bio}</p>
            <p><b>{user.booksRead}</b> libros leidos . <b>{user.reviewsCount}</b> reseñas</p>
        </div>
    )
}

export default UserProfile;