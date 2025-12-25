import html from '../../assets/HTML5.png'
import css from '../../assets/CSS 3.png'
import bootstrap from '../../assets/Bootstrap.png'
import js from '../../assets/JS.png'
import reactJs from '../../assets/RectJs.png'
import mySql from '../../assets/MySQL.png'
import Java from '../../assets/Java.png'
import Postman from '../../assets/Postman-Logo-Vector-300x300.jpg'
import springBoot from'../../assets/spring-boot-1_5zDxm9B.jpg'
import github from'../../assets/GitHub-Logo.png'


import './Skills.css'

const Skills = () => {
  return (
   <>
   <div className="skills-section">
     <h2 className="skills-heading text-center text-bold">Skills Set </h2>
     <p className="tech text-center text-secondary">Technologies I work with 💼</p>

<section className='skill-sections'>
     <div className="tech-stack-1 ">
        <img src={html} alt="html"              title='HTML'   />
        <img src={css} alt="css"                title='CSS'   />
        <img src={bootstrap} alt="bootstrap"    title='Bootstrap'    />
  
        <img src={js} alt="js"                  title='JavaScript'    />
        <img src={reactJs} alt="reactjs"        title='Reactjs'     />
     </div>

     <div className="tech-stack-2 " >

        <img src={springBoot} alt="Postman"  title='GitHub'   />

        
        
        <img src={Java} alt="mySql"          title='Java'   />
        
        <img src={mySql} alt="mySql"         title='MySql'   />
        

         <img src={Postman} alt="Postman"    title='Postman'   />

         <img src={github} alt="Postman"     title='GitHub'   />

     </div>

</section>
<br /><br /><br />

   </div>
   </>
  )
}

export default Skills