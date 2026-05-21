function Cv({cv,className})
{
    return(
        <>
        <div className={className}>
            <header className={`${className}header`}>
                <h1><span style={{color:"white"}}>My</span>Cv</h1>
                <p className={`${className}header-p`}>design your cv with us</p>
            </header>
            <section className={`contact-section`}>
                <h2>Contact Info</h2>
                <p>Name: {cv.name}</p>
                <p>Email: {cv.email}</p>
                <p>Phone: {cv.phone}</p>
                <p>Address: {cv.address}</p>
            </section>
            <section className="about-section">
                <h2>About me</h2>
                <p>
                    {cv.about}
                </p>
            </section>
            <section className="skills-section">
                <h2>A list of my Skills</h2>
                {cv.skills.map((skill)=><li key={skill}>{skill}</li>)}
            </section>
            <footer>
                <p>&copy; 2026 Entropy. All rights reserved.</p>
                <p>Written by Dice</p>
            </footer>
        </div>
        </>
    )
}

export default Cv