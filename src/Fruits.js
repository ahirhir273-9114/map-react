import './Fruits.css';

function Fruits(){
    const arr = [
        {
            No : "1",
            Name : "Apple"
        },
        {
            No : "2",
            Name : "Banana"
        },
        {
            No : "3",
            Name : "Grapes"
        },
        {
            No : "4",
            Name : "Mango"
        },
        {
            No : "5",
            Name : "Pineapple"
        },
        {
            No : "6",
            Name : "Coconut"
        },
        {
            No : "7",
            Name : "Watermalon"
        },
        {
            No : "8",
            Name : "Orange"
        },
        {
            No : "9",
            Name : "Kiwi"
        },
        {
            No : "10",
            Name : "Cherry"
        }

    ]
    return(
        <div className='Fruits'>
            {
                arr.map((data)=>{
                    return(
                        <div className='list'>
                            <div className='no'>
                            <h1>{data.No}</h1>
                            </div>
                            <div className='name'>
                            <h1>{data.Name}</h1>
                            </div>
                        </div>
                    );
                })
            }
        </div>
    );
}

export default Fruits;