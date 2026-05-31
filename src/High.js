import './High.css';

function High(){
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
        <div className='High'>
            {
                arr.map((data)=>{
                    return(
                        <div className='list' style={{backgroundColor: data.No % 2 !== 0 ? 'orange' : 'white'}}>
                            <div className='no'>
                            <h1>{data % 2 !== 0 ? data.No : null}</h1>
                            </div>
                            <div className='name'>
                            <h1>{data % 2 !== 0 ? data.Name : null}</h1>
                            </div>
                        </div>
                    );
                })
            }
        </div>
    );
}

export default High;