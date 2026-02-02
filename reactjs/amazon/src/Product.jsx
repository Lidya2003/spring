// import React, { Component } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <h1>{this.props.data1}</h1>
//       </div>
//     )
//   }
// }
//===================================================================

// import React, { Component } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <h1>{this.props.data1.name}</h1>
//         <h1>{this.props.data1.age}</h1>

//       </div>
//     )
//   }
// }

import React, { Fragment } from 'react'

function Product(props) {
  console.log(props);
  
  return (
    <div>
      {
     props.lio1.products.map((lio)=>{
      console.log(lio);
      return <Fragment>
        <img src={lio.images[0]} alt="" />
      </Fragment>
     })
      }
    </div>
  )
}

export default Product