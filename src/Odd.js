import './Odd.css';

function Odd() {   
  const od = [1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

  return (
    <div className='Odd'>
      <h1>Odd Number</h1>
      {od.map((num)=>{
        return(
            <div className='odd'>
                <h1>{num % 2 !== 0 ? num : null}</h1>
            </div>
        );
      })}

    </div>
  );
}


export default Odd;