function Button(){
    let count=0;
    // const handleCllick=(name)=>{
    //     if(count<3){
    //         count++;
    //         console.log(`${name} you clicked me ${count} times`);
    //     }
    //     else{
    //         console.log(`${name} stop clicking me!`);
    //     }
    //  };
    const handleCllick=(e)=>e.target.textContent="OUCH 🤕";
    const handleCllick2=(name)=>console.log(`${name} stop clicking me`);
    return (
        <button onDoubleClick={(e)=>handleCllick(e)} className="button">Click me🤪</button>
    );
}
export default Button;