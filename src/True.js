import './True.css';

function True(){
    const fr = [
        {
            no: 1 ,
            name: "Aakash" ,
            con: 7684365837,
            active: true
        },
        {
            no: 2 ,
            name: "Aakash" ,
            con: 7684365837,
            active: true
        },
        {
            no: 3 ,
            name: "Aakash" ,
            con: 7684365837,
            active:true
        },
        {
            no: 4 ,
            name: "Aakash" ,
            con: 7684365837,
            active:false
        },
        {
            no: 5 ,
            name: "Aakash" ,
            con: 7684365837,
            active:true
        },
        {
            no: 6 ,
            name: "Aakash" ,
            con: 7684365837,
            active:true
        },
        {
            no: 7 ,
            name: "Aakash" ,
            con: 7684365837,
            active:true
        },
        {
            no: 8 ,
            name: "Aakash" ,
            con: 7684365837,
            active:true
        },
        {
            no: 9 ,
            name: "Aakash" ,
            con: 7684365837,
            active:false
        },
        {
            no: 10 ,
            name: "Aakash" ,
            con: 7684365837,
            active:true
        }

    ];
    return(
        <div className='True'>
            <div className='detail'>
                <h1>NO</h1>
                <h1>Name</h1>
                <h1>Contact</h1>
            </div>
            {fr.map((item) =>{
                return(
                    <div className='itm'>
                        <h3>{item.active && item.no}</h3>
                        <h2>{item.active && item.name}</h2>
                        <h3>{item.active && item.con}</h3>
                    </div>
                );
            })}
        </div>
    );
}

export default True;
