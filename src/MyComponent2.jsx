import React,{useState} from "react";

function MyComponent2(){
    const [name,setName]=useState("Guest");
    const [quantity,setQuantity]=useState();
    const[comment,setComment]=useState("");
    const [payment,setPayment]=useState("");
    const [shipping,setShipping]=useState("")


    function handleNameChange(event){
        setName(event.target.value);
    }
    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }
    function handleCommentChange(event){
        setComment(event.target.value);
    }
    function handlePaymentChange(event){
        setPayment(event.target.value);
    }
    function handleShippingChange(event){
        setShipping(event.target.value);
    }
    return(
        <div>
            <input value={name} onChange={handleNameChange} id="" />
            <p>Name: {name}</p>

            <input value={quantity} onChange={handleQuantityChange} type="number"/>
            <p>Quantity: {quantity}</p>

            <textarea value={comment} onChange={handleCommentChange} placeholder="enter delivery inst"></textarea>
            <p>Comment:{comment}</p>

            <select value={payment} onChange={handlePaymentChange} id="">
                <option value="">Select an option</option>
                <option value="visa">Visa</option>
                <option value="masterCard">Mastercard</option>
                <option value="giftCard">Giftcard</option>
            </select>
            <p>Payment:{payment}</p>

            <label >
                <input type="radio" value="Pick up" 
                    checked={shipping=="Pick up"}
                    onChange={handleShippingChange}/>
                Pickup
            </label>
            <br />
            <label >
                <input type="radio" value="Delivery" 
                    checked={shipping=="Delivery"}
                    onChange={handleShippingChange}/>
                Delivery
            </label>
            <p>Shipping:{shipping}</p>
        </div>
    );
}
export default MyComponent2