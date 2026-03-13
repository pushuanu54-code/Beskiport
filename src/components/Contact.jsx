import { motion } from "framer-motion";

function Contact(){

const sectionStyle={
minHeight:"100vh",
display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",
background:"#020617",
color:"white",
padding:"80px 20px",
position:"relative",
overflow:"hidden",
textAlign:"center"
}

const cardStyle={
background:"rgba(255,255,255,0.05)",
padding:"40px",
borderRadius:"12px",
backdropFilter:"blur(10px)",
boxShadow:"0 10px 30px rgba(0,0,0,0.6)",
lineHeight:"2",
maxWidth:"400px",
zIndex:1
}

const phoneStyle={
color:"#38bdf8",   // sky blue
fontWeight:"bold"
}

return(

<section id="contact" style={sectionStyle}>

{/* Animated Background Lines */}

<motion.div
animate={{x:[-200,200,-200]}}
transition={{duration:12,repeat:Infinity,ease:"linear"}}
style={{
position:"absolute",
width:"600px",
height:"4px",
background:"linear-gradient(90deg,#6366f1,#3b82f6)",
top:"25%",
opacity:0.5
}}
/>

<motion.div
animate={{x:[200,-200,200]}}
transition={{duration:15,repeat:Infinity,ease:"linear"}}
style={{
position:"absolute",
width:"500px",
height:"4px",
background:"linear-gradient(90deg,#a855f7,#06b6d4)",
top:"60%",
opacity:0.5
}}
/>

{/* Title */}

<motion.h2
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
style={{fontSize:"34px",marginBottom:"40px"}}
>
Contact
</motion.h2>

{/* Contact Card */}

<motion.div
initial={{opacity:0,scale:0.9}}
whileInView={{opacity:1,scale:1}}
transition={{duration:0.7}}
style={cardStyle}
>

<motion.p
initial={{opacity:0}}
whileInView={{opacity:1}}
transition={{delay:0.3}}
>

Email: beskibeski22@gmail.com <br/>
 <span style={phoneStyle}>Phone : 9025313539</span> <br/>
Location: Bangalore

</motion.p>

</motion.div>

</section>

)

}

export default Contact