import React, { Component } from 'react'
import C1 from './C1'
import C2 from './C2'

export default class Box1 extends Component {
  render() {
    return (
      <div id='box1'>
        <C1></C1>
        <C2></C2>
      </div>
    )
  }
}
