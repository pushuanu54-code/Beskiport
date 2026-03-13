import { motion } from "framer-motion";

function Experience(){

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
overflow:"hidden"
}

const cardStyle={
maxWidth:"800px",
background:"rgba(255,255,255,0.05)",
backdropFilter:"blur(10px)",
padding:"30px",
borderRadius:"12px",
lineHeight:"1.8",
boxShadow:"0 10px 30px rgba(0,0,0,0.5)"
}

return(

<section id="experience" style={sectionStyle}>

{/* Background Animation Circles */}

<motion.div
animate={{y:[0,-40,0]}}
transition={{repeat:Infinity,duration:6}}
style={{
position:"absolute",
width:"200px",
height:"200px",
borderRadius:"50%",
background:"rgba(59,130,246,0.2)",
top:"10%",
left:"10%"
}}
/>

<motion.div
animate={{y:[0,40,0]}}
transition={{repeat:Infinity,duration:8}}
style={{
position:"absolute",
width:"250px",
height:"250px",
borderRadius:"50%",
background:"rgba(168,85,247,0.2)",
bottom:"10%",
right:"10%"
}}
/>

{/* Title */}

<motion.h2
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.7}}
style={{marginBottom:"40px",fontSize:"32px"}}
>
 Experience
</motion.h2>

{/* Card */}

<motion.div
initial={{opacity:0,scale:0.9}}
whileInView={{opacity:1,scale:1}}
transition={{duration:0.6}}
style={cardStyle}
>

<h3 style={{marginBottom:"10px",}}>
Digital Marketing Intern
</h3>

<p style={{marginBottom:"20px",color:"skyblue"}}>
SN Info System (Nov 2025 – Feb 2026)
</p>

<ul style={{paddingLeft:"20px"}}>

<li>Performed keyword research and identified target keywords for SEO focused content.</li>

<li>Created SEO optimized articles and blog content to improve search visibility and organic reach.</li>

<li>Supported on page SEO activities including meta title, meta description, headings and internal linking.</li>

<li>Assisted in lead generation by improving landing page relevance and content structure.</li>

<li>Created and scheduled social media posts using Canva and content calendars.</li>

<li>Tracked website performance using Google Analytics including traffic, engagement and user behavior.</li>

</ul>

</motion.div>

</section>

)

}

export default Experience