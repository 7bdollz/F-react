function Form({className,onInputChange,addSkill,skillInput,setSkillInput})
{
    const submitForm=(e)=>
    {
        e.preventDefault()
    }
    return(
        <>
        <header className={`${className}header`}>
            <h1><span style={{color:"white"}}>My</span>Cv</h1>
            <p className={`${className}header-p`}>design your cv with us</p>
        </header>
        <form className={className} onSubmit={(e)=>submitForm(e)}>
            <section className="contact-info">
                <h2>Contact info</h2>
                <label htmlFor="name">Name:</label>
                <input id="name" type="text" name="name" placeholder="your full name" onChange={(e)=>onInputChange(e)}/>
                <label htmlFor="email">Email:</label>
                <input id="email" type="email" name="email" placeholder="your email" onChange={(e)=>onInputChange(e)}/>
                <label htmlFor="phone">Phone:</label>
                <input id="phone" type="tel" name="phone" placeholder="your phone number" onChange={(e)=>onInputChange(e)}/>
                <label htmlFor="address">Address:</label>
                <input id="address" type="text" name="address" placeholder="your Address" onChange={(e)=>onInputChange(e)}/>            
            </section>
            <section>
                <h2>About</h2>
                <textarea name="about" id="about" onChange={(e)=>onInputChange(e)} rows={6} cols={40}></textarea>
            </section>
            <section style={{display:"flex",}}>
                <h2 style={{padding:10+"px"}}>Skills</h2>
                <section>
                    <input type="text" name="skills" value={skillInput} id="skills" onChange={(e)=>setSkillInput(e.target.value)} />
                    <button onClick={addSkill()}>Add</button>
                </section>
                
            </section>
        </form>
        </>
    )
}

export default Form