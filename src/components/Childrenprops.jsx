import React from "react";
export class Childrenprops extends React.Component{
    render(){
        return(
            <>
            <div>
            <div  style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", width:"200px" }}>

                {/* --------General props-------------------- */}
                    <h1>Students Details</h1>
                    <p>sRollNo: {this.props.srollno}</p>
                    <p>sName: {this.props.sname}</p>
                    <p>sBranch: {this.props.sbranch}</p>
                    <p>sCollege: {this.props.scollege}</p>  
                    
                {/* --------Children props-------------------- */} 

                    {/* Render the list using Props */}
                    <ul>
                        {
                        this.props.skills.map((item,index)=>(
                            // <p key={index}>{item}</p>
                            <li key={index}>{item}</li>
                        ))

                    }
                    </ul>
                    
                    {/* Normal children props */}
                    <p style={{color:"grey",fontSize:"10px",backgroundColor:"greenyellow"}}>{this.props.children}</p> 
                    
            </div>
            </div>
            </>
        )
    }

}