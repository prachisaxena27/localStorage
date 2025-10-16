import React from 'react'

const Product = () => {
    const arr = ["mobile", "laptop", "cracker", "tv", "mobile", "laptop", "cracker", "tv", "mobile", "laptop", "cracker", "tv", "mobile", "laptop", "cracker", "tv", "mobile", "laptop", "cracker", "tv", "mobile", "laptop", "cracker", "tv", "mobile", "laptop", "cracker", "tv",]
    return (
        <div>
        
        
      <div className='main_box'>    
        {
            arr.map((item)=><div className='box'>{item}</div>)
        }</div>
        
        </div>
    )
}

export default Product