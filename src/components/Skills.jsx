import { motion } from "framer-motion";

function Skills(){

const skills=[
"SEO",
"Content Writing / Blog",
"AI Website Development",
"Keyword Research and On-Page SEO",
"Meta Ads (Basic)",
"Campaign Performance",
"Digital Marketing"
]

const sectionStyle={
minHeight:"100vh",
display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",
padding:"80px 20px",
background:"#020617",
color:"white",
position:"relative",
overflow:"hidden",
textAlign:"center"
}

return(

<section id="skills" style={sectionStyle}>

{/* Animated Gradient Background */}

<motion.div
animate={{
scale:[1,1.3,1],
rotate:[0,180,360]
}}
transition={{
duration:20,
repeat:Infinity,
ease:"linear"
}}
style={{
position:"absolute",
width:"500px",
height:"500px",
background:"linear-gradient(45deg,#6366f1,#a855f7,#3b82f6)",
filter:"blur(120px)",
top:"-100px",
left:"-150px",
opacity:0.4
}}
/>

<motion.div
animate={{
scale:[1,1.4,1],
rotate:[360,180,0]
}}
transition={{
duration:18,
repeat:Infinity,
ease:"linear"
}}
style={{
position:"absolute",
width:"500px",
height:"500px",
background:"linear-gradient(45deg,#22c55e,#06b6d4,#6366f1)",
filter:"blur(120px)",
bottom:"-120px",
right:"-150px",
opacity:0.4
}}
/>

{/* Title */}

<motion.h2
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.8}}
style={{fontSize:"36px",marginBottom:"40px"}}
>
Skills
</motion.h2>

{/* Skills Grid */}

<div
style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
gap:"20px",
maxWidth:"900px",
width:"100%",
zIndex:1
}}
>

{skills.map((skill,index)=>(

<motion.div
key={index}
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
whileHover={{scale:1.08}}
transition={{duration:0.4}}
style={{
padding:"16px",
background:"rgba(255,255,255,0.06)",
backdropFilter:"blur(10px)",
borderRadius:"12px",
boxShadow:"0 8px 25px rgba(0,0,0,0.5)"
}}
>

{skill}

</motion.div>

))}

</div>

</section>

)

}

export default Skills