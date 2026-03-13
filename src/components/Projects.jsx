import { motion } from "framer-motion";

function Projects(){

const sectionStyle={
minHeight:"100vh",
display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",
padding:"80px 20px",
background:"linear-gradient(135deg,#020617,#0f172a)",
color:"white",
position:"relative",
overflow:"hidden",
textAlign:"center"
}

const cardStyle={
maxWidth:"750px",
background:"rgba(255,255,255,0.05)",
backdropFilter:"blur(10px)",
padding:"35px",
borderRadius:"12px",
lineHeight:"1.8",
boxShadow:"0 10px 30px rgba(0,0,0,0.6)"
}

return(

<section id="projects" style={sectionStyle}>

{/* Background Animated Shapes */}

<motion.div
animate={{y:[0,-40,0]}}
transition={{repeat:Infinity,duration:6}}
style={{
position:"absolute",
width:"220px",
height:"220px",
borderRadius:"50%",
background:"rgba(59,130,246,0.2)",
top:"12%",
left:"8%"
}}
/>

<motion.div
animate={{y:[0,40,0]}}
transition={{repeat:Infinity,duration:8}}
style={{
position:"absolute",
width:"260px",
height:"260px",
borderRadius:"50%",
background:"rgba(168,85,247,0.2)",
bottom:"10%",
right:"10%"
}}
/>

{/* Section Title */}

<motion.h2
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.7}}
style={{fontSize:"34px",marginBottom:"40px"}}
>
Project
</motion.h2>

{/* Project Card */}

<motion.div
initial={{opacity:0,scale:0.9}}
whileInView={{opacity:1,scale:1}}
whileHover={{scale:1.05}}
transition={{duration:0.6}}
style={cardStyle}
>

<h3 style={{marginBottom:"15px",color:"skyblue"}}>
Gym Trainer Website
</h3>

<p style={{textAlign:"justify"}}>

This project involved designing and developing a mobile-first Gym and Fitness Trainer website using the WIX Vibe platform with Mobile Flex layout. The website was structured to provide a clean user interface and responsive experience across devices, ensuring smooth navigation and proper text spacing for mobile users. The project focused on implementing lead-generation features such as Book Free Trial, WhatsApp contact integration, Call Now buttons and contact forms to encourage user engagement. Additional sections including training programs, pricing details, client testimonials and FAQ were organized carefully to improve user trust, engagement and conversion rates while maintaining a professional digital presence for the fitness trainer.

</p>

</motion.div>

</section>

)

}

export default Projects