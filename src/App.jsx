import Cv from "./components/cv"
import { useState } from "react"
import Form from "./components/form"
import Button from "./components/button"
import React from "react"

function App()
{
    const [display,setDisplay] = useState("hide")
    const [cv,setCv]=useState({name:"",phone:"",email:"",address:"",about:"",skills:["react","javascript","html","css"]})
    const [skillInput,setSkillInput] = useState("")
    const cvChange = (e)=>
    {
        const {name,value} = e.target
        setCv((prev)=>({...prev,[name]:value}))
        console.log(cv.name)
    }

    const Addskill = ()=>
    {
        if(skillInput.trim() !== "")
        {
            setCv((prev)=>({...prev,skills:[...prev.skills,skillInput]}))
            setSkillInput("")
        }
    }

    const switchView = ()=>
    {
        display == "hide"?setDisplay("show"):setDisplay("hide")
    }
    return(
        <>
        {display == "hide"?<Form className={"form"} onInputChange={(e)=>cvChange(e)} setSkillInput={setSkillInput} addSkill={Addskill}/>:<Cv cv={cv} className={"cv"}/>}
        <Button handleClick={()=>{switchView()}} className={"switchButton"} content={display}/>
        </>
        
    )
}

export default App