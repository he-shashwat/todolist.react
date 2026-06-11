 
 function ProfilePictue(){
    const imgUrl=`./src/assets/profile.jpeg`;
    const handleClick=(e)=>e.target.style.display="none";
    return(<img onClick={(e)=>handleClick(e)} src={imgUrl}></img>);
 }
 export default ProfilePictue