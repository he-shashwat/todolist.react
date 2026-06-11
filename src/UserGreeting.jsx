import PropTypes from 'prop-types';
function UserGreeting( {
     isLoggedIn=false,
    username="guest",
}){
   
    return ( isLoggedIn ?<h2 className="welcome-msg">Welcome {username}</h2>:<h2 className="login-prompt">please login to continue</h2>);
}
UserGreeting.propTypes={
    isLoggedIn:PropTypes.bool,
    username:PropTypes.string,
}
UserGreeting.defaultProps={
     isLoggedIn:false,
    username:"guest",
}
export default UserGreeting