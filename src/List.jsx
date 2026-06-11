import PropTypes from 'prop-types'
function List({
    category="Category",
    items=[],
}){
   
    // fruits.sort((a,b)=>a.name.localeCompare(b.name));
    // fruits.sort((a,b)=>b.name.localeCompare(a.name));
    // fruits.sort((a,b)=>b.calories-a.calories);
    // const category=category;
    // const itemList=items;


    const loCalItems=items.filter(item=>item.calories<100);
    const highCalItems=items.filter(item=>item.calories>=100);

    // const listItems=loCalFruits.map(loCalFruit=><li key={loCalFruit.id}>
    //                                         {loCalFruit.name}: &nbsp;
    //                                         <b>{loCalFruit.calories}</b></li>);
    
    const listItems=items.map(item=><li key={item.id}>
                                            {item.name}: &nbsp;
                                            <b>{item.calories}</b></li>);
    return(<>
        <h3 className="list-category">{category}</h3>
        <ol className="listItems">{listItems}</ol></>
    );
}
List.PropTypes={
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({id:PropTypes.number,
                                              name:PropTypes.string,
                                              calories:PropTypes.number,}))
}
export default List