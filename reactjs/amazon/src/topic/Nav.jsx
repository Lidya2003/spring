import React, { Component } from "react";
import Home from "./Home";
import Logo from "./Logo";
import Search from "./Search";


export default class Nav extends Component{
    render(){
        return (
            <div id='Nav'>
                <Home></Home>
                <Logo></Logo>
                <Search></Search>
            </div>
        )
    }
}