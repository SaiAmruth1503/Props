import { Childrenprops } from "./components/Childrenprops"
import { Generalprops } from "./components/Generalprops"




function App() {


  return (
    <>
      {/* <Generalprops  srollno="103" sname="Sai Amruth" sbranch="EEE" scollege="CBIT"/>
      <Generalprops  srollno="256" sname="Anil" sbranch="ECE" scollege="BRET"/>
      <Generalprops  srollno="364" sname="Wasim Akram" sbranch="CSE" scollege="CVR"/>
      <Generalprops  srollno="463" sname="Hemanth" sbranch="Civil" scollege="GNIT"/> */}

      <Childrenprops  srollno="364" sname="Wasim Akram" sbranch="CSE" scollege="CVR" skills={["HTML", "CSS", "JS", "Bootstrap", "Python", "Django"]}/>

      {/* <Childrenprops srollno="539" sname="Rajesh" sbranch="CSM" scollege="CBIT"><div><h1>Childrenprops</h1></div></Childrenprops> */}

    </>
  )
}

export default App
