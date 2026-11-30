import { formatDate } from "../utils/formatDate";

function ProfileInfo({profile}) {
  return (
    <div>
        <p>Full name: {profile.fullName}</p>
        <p>Display name: {profile.displayName}</p>
        <p>Email: {profile.email}</p>
        <p>Member since: {formatDate(profile.createdAt)}</p>
    </div>
  )
}

export default ProfileInfo