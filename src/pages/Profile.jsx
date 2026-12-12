import UserProfile from "../components/profile/UserProfile";
import CurrentlyReading from "../components/profile/CurrentlyReading";
import Reviews from "../components/reviews/Reviews";
import Library from "../components/library/Library";

import user from "../data/user";
import reviews from "../data/reviews";

function Profile(){
    return(
        <main>
            <UserProfile user={user}/>
            <CurrentlyReading book={CurrentlyReading.book} currentPage={CurrentlyReading.currentPage}/>
            <Reviews reviews={reviews}/>
            <Library />
        </main>
    )
}

export default Profile;