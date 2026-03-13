import { motion } from "framer-motion";

function About(){

const sectionStyle={
minHeight:"100vh",
display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",
padding:"80px 20px",
background:"linear-gradient(135deg,#0f172a,#020617)",
color:"white",
position:"relative",
overflow:"hidden",
textAlign:"center"
}

const cardStyle={
maxWidth:"800px",
background:"rgba(255,255,255,0.05)",
backdropFilter:"blur(10px)",
padding:"40px",
borderRadius:"12px",
lineHeight:"1.8",
boxShadow:"0 10px 30px rgba(0,0,0,0.6)"
}

return(

<section id="about" style={sectionStyle}>

{/* Floating Background Animation */}

<motion.div
animate={{y:[0,-40,0]}}
transition={{repeat:Infinity,duration:7}}
style={{
position:"absolute",
width:"220px",
height:"220px",
borderRadius:"50%",
background:"rgba(99,102,241,0.2)",
top:"15%",
left:"8%"
}}
/>

<motion.div
animate={{y:[0,40,0]}}
transition={{repeat:Infinity,duration:9}}
style={{
position:"absolute",
width:"260px",
height:"260px",
borderRadius:"50%",
background:"rgba(168,85,247,0.2)",
bottom:"15%",
right:"10%"
}}
/>

{/* Title */}

<motion.h2
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
style={{fontSize:"34px",marginBottom:"40px"}}
>
About Me
</motion.h2>

{/* Content Card */}

<motion.div
initial={{opacity:0,scale:0.9}}
whileInView={{opacity:1,scale:1}}
transition={{duration:0.7}}
style={cardStyle}
>

<p>

Motivated BCA graduate with hands-on experience as a Digital Marketing Intern focusing on SEO, keyword research, on-page optimization, content writing, article creation, lead generation and social media support.

Strong analytical mindset with practical knowledge of Google Analytics, WordPress and content marketing strategies to improve search visibility, increase organic traffic and support business growth.

</p>

</motion.div>

</section>

)

}

export default About