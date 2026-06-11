import profilePic from './assets/profile.jpeg'
function Card(){
    return(
        <div className="card">
            <img className="card-image" src={profilePic} alt="pfp" />
            <h2 className='card-title'>Shashwat</h2>
            <p className='card-text'>I sleep</p>
        </div>
    )

}
export default Card