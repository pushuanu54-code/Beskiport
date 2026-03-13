import { motion } from "framer-motion";

function Navbar(){

const navStyle={
display:"flex",
justifyContent:"flex-start",
alignItems:"center",
padding:"20px 40px",
background:"#020617",
color:"white",
position:"fixed",
width:"100%",
top:"0",
left:"0",
zIndex:"1000"
}

return(

<motion.nav
initial={{y:-100}}
animate={{y:0}}
transition={{duration:0.7}}
style={navStyle}
>

<h2 style={{margin:0,fontWeight:"bold"}}>
MyPortfolio
</h2>

</motion.nav>

)

}

export default Navbar