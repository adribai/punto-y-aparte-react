import styles from "./UserProfile.module.css";

function UserProfile({user}){
    return(
        <div className={styles.profile}>
            <div className={styles.avatar}>{user.initials}</div>
            <h2>{user.name}</h2>
            <p>@{user.username}</p>
            <p>{user.bio}</p>
            <p><b>{user.booksRead}</b> libros leidos . <b>{user.reviewsCount}</b> reseñas</p>
        </div>
    )
}

export default UserProfile;