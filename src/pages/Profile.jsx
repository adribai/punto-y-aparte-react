import UserProfile from "../components/profile/UserProfile";
import CurrentlyReading from "../components/profile/CurrentlyReading";
import currentlyReading from "../data/currentlyReading";
import Reviews from "../components/reviews/Reviews";
import Library from "../components/library/Library";

import user from "../data/user";
import reviews from "../data/reviews";

function Profile({books,removeBook}){
    return(
        <main>
            <UserProfile user={user}/>
            <CurrentlyReading book={currentlyReading.book} currentPage={currentlyReading.currentPage}/>
            <Reviews reviews={reviews}/>
            <Library books={books} removeBook={removeBook}/>
        </main>
    )
}

export default Profile;