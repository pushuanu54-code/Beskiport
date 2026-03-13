import { motion } from "framer-motion";

function Education(){

const sectionStyle={
minHeight:"100vh",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
background:"#020617",
color:"white",
padding:"80px 20px",
position:"relative",
overflow:"hidden",
textAlign:"center"
}

const cardContainer={
display:"flex",
flexWrap:"wrap",
justifyContent:"center",
gap:"30px",
maxWidth:"900px",
zIndex:2
}

const cardStyle={
background:"rgba(255,255,255,0.06)",
padding:"30px",
borderRadius:"14px",
width:"260px",
backdropFilter:"blur(12px)",
boxShadow:"0 10px 35px rgba(0,0,0,0.6)"
}

return(

<section id="education" style={sectionStyle}>

{/* Animated Gradient Wave Background */}

<motion.div
animate={{
scale:[1,1.2,1],
rotate:[0,180,360]
}}
transition={{
duration:25,
repeat:Infinity,
ease:"linear"
}}
style={{
position:"absolute",
width:"600px",
height:"600px",
borderRadius:"50%",
background:"linear-gradient(45deg,#6366f1,#8b5cf6,#3b82f6)",
filter:"blur(140px)",
top:"-150px",
left:"-200px",
opacity:0.4
}}
/>

<motion.div
animate={{
scale:[1,1.3,1],
rotate:[360,180,0]
}}
transition={{
duration:30,
repeat:Infinity,
ease:"linear"
}}
style={{
position:"absolute",
width:"700px",
height:"700px",
borderRadius:"50%",
background:"linear-gradient(45deg,#22c55e,#06b6d4,#6366f1)",
filter:"blur(160px)",
bottom:"-200px",
right:"-200px",
opacity:0.4
}}
/>

{/* Floating Light Particles */}

<motion.div
animate={{y:[0,-30,0]}}
transition={{duration:6,repeat:Infinity}}
style={{
position:"absolute",
width:"8px",
height:"8px",
background:"white",
borderRadius:"50%",
top:"30%",
left:"20%",
opacity:0.7
}}
/>

<motion.div
animate={{y:[0,30,0]}}
transition={{duration:8,repeat:Infinity}}
style={{
position:"absolute",
width:"6px",
height:"6px",
background:"#60a5fa",
borderRadius:"50%",
top:"60%",
right:"25%",
opacity:0.7
}}
/>

{/* Title */}

<motion.h2
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
style={{fontSize:"36px",marginBottom:"50px",zIndex:2}}
>
Education
</motion.h2>

{/* Cards */}

<div style={cardContainer}>

<motion.div
style={cardStyle}
initial={{opacity:0,y:50}}
whileInView={{opacity:1,y:0}}
whileHover={{scale:1.08}}
transition={{duration:0.5}}
>

<h3>SSLC</h3>
<p style={{color:"skyblue"}}>2019 - 2020</p>
<p>X Private</p>
<p>61%</p>

</motion.div>


<motion.div
style={cardStyle}
initial={{opacity:0,y:50}}
whileInView={{opacity:1,y:0}}
whileHover={{scale:1.08}}
transition={{duration:0.6}}
>

<h3>PUC</h3>
<p style={{color:"skyblue"}}>2020 - 2022</p>
<p>Government Higher Secondary School</p>
<p>62%</p>

</motion.div>


<motion.div
style={cardStyle}
initial={{opacity:0,y:50}}
whileInView={{opacity:1,y:0}}
whileHover={{scale:1.08}}
transition={{duration:0.7}}
>

<h3>BCA Degree</h3>
<p style={{color:"skyblue"}}>2022 - 2025</p>
<p>Bharathidasan University</p>
<p>National College</p>
<p>75%</p>

</motion.div>

</div>

</section>

)

}

export default Education