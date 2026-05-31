import './Product.css';

function Product(){
    const ar = [
        {
            img:"https://i.pinimg.com/1200x/9d/c0/51/9dc051bbbb226d960217b28f1895c222.jpg",
            name:"BLACK LABEL",
            Price:"RS.6,549",
            bt: "ADD TO CART"
        },
        {
            img:"https://i.pinimg.com/736x/bd/00/f0/bd00f0fbd8a32f41c42c7ed9fb0d0304.jpg",
            name:"JACK DANIEL'S",
            Price:"RS.2,390",
            bt: "ADD TO CART"
        },
        {
            img:"https://i.pinimg.com/1200x/22/ce/d0/22ced01cff7958fd8559f7418ac30afc.jpg",
            name:"PASSPORT SCOTCH",
            Price:"RS.5,190",
            bt: "ADD TO CART"
        },
        {
            img:"https://i.pinimg.com/736x/53/58/a3/5358a3da7532d16ad5b902c917138b08.jpg",
            name:"RED LABEL",
            Price:"RS.2,463",
            bt: "ADD TO CART"
        },
        {
            img:"https://i.pinimg.com/1200x/c3/60/37/c360375fe8fbbd67d47634bad43f3fe4.jpg",
            name:"CHIVAS REGAL",
            Price:"RS.4,400",
            bt: "ADD TO CART"
        },
        {
            img:"https://i.pinimg.com/1200x/4d/be/1f/4dbe1ff9aecfd983f6f2eebaaa9b1a68.jpg",
            name:"JIM BEAM",
            Price:"RS.4,500",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/fb/4b/9c/fb4b9cc9c2d90feb6ec4468941c2834c.jpg",
            name:"JAMESON",
            Price:"RS.4,199",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/76/20/2d/76202db6a0802e010ff3aac1e5bfa409.jpg",
            name:"INDRI",
            Price:"RS.8,840",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/736x/3d/1a/ab/3d1aabbfe719693027ddc281f7867f7f.jpg",
            name:"CORONA",
            Price:"RS.125",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/a0/a2/99/a0a29960e328d218c15531926534e50a.jpg",
            name:"HEINEKEN",
            Price:"RS.124",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/4a/99/e5/4a99e5011be4dc2085052f9fdccc4803.jpg",
            name:"BUDWEISER",
            Price:"RS.120",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/2e/91/c6/2e91c6566ee3ccada61a925208a6aa5a.jpg",
            name:"KINGFISHER",
            Price:"RS.100",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/736x/77/36/e0/7736e0b64b2a6912511d11e989db3001.jpg",
            name:"OLD MONK",
            Price:"RS.2,200",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/736x/90/42/dc/9042dc9f46a80af36075137c8d4dd4d4.jpg",
            name:"GOLD RATIO RUM",
            Price:"RS.3,699",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/736x/67/b4/66/67b466a045b98975b8073bdfffa573e9.jpg",
            name:"GLENFIDDICH",
            Price:"RS.9,999",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/2f/3d/ff/2f3dffa9742119a31760cde773fb0e05.jpg",
            name:"MAKER'S 46",
            Price:"RS.8,999",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/736x/ca/4c/a3/ca4ca31552092ca067d5ef35289fa3f7.jpg",
            name:"BOMBAY SAPPHIRE",
            Price:"RS.6,099",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/a9/b0/2d/a9b02d81a84b9530071ace6aecfe99db.jpg",
            name:"DALMORE",
            Price:"RS.4,999",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/0a/b5/28/0ab5280a150b5c4fb194069acae08dd2.jpg",
            name:"AMRUT",
            Price:"RS.6,999",
            bt : "ADD TO CART" 
        },
        {
            img:"https://i.pinimg.com/1200x/ad/2c/e1/ad2ce1f4cbc1890a9685add82df9e950.jpg",
            name:"BACARDI",
            Price:"RS.2,657",
            bt : "ADD TO CART" 
        }
    ]
    return(
        <div className='Product'>
            {
                ar.map((product)=>{
                    return(
                        <div className='card'>
                            <div className='im'>
                            <img src = {product.img} alt=''/>
                            </div>
                            <div className='na'>
                            <h2>{product.name}</h2>
                            </div>
                            <div className='price'>
                            <h3>{product.Price}</h3>
                            </div>
                            <div className='bu'>
                            <button className='btn-grad'>{product.bt}</button>
                            </div>
                            
                        </div>
                    );
                })
            }
        </div>
    );
}

export default Product;