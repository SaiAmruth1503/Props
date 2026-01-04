import React from "react";

export class Generalprops extends React.Component{
    render(){
        return(
            <div>
                <div  style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", width:"200px"}}>
                    <h1>Students Details</h1>
                    <p>sRollNo: {this.props.srollno}</p>
                    <p>sName: {this.props.sname}</p>
                    <p>sBranch: {this.props.sbranch}</p>
                    <p>sCollege: {this.props.scollege}</p>
                
                </div>
            </div>
        )
    }
}