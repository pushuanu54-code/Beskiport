import { motion } from "framer-motion";

function Home(){

const sectionStyle={
  minHeight:"100vh",
  display:"flex",
  flexDirection:"column",
  justifyContent:"center",
  alignItems:"center",
  textAlign:"center",
  color:"white",
  backgroundImage:"url('https://media.istockphoto.com/id/1293976473/video/digital-data-financial-investment-trends-financial-business-diagram-with-charts-and-stock.jpg?s=640x640&k=20&c=WFdJJxEbYiMrljsHR_UQkHtNo13r3RkoPS8Us26ncoE=')",
  backgroundSize:"cover",
  backgroundPosition:"center",
  backgroundRepeat:"no-repeat"
}

return(

<section style={sectionStyle}>

<motion.h1
initial={{opacity:0,y:50}}
animate={{opacity:1,y:0}}
transition={{duration:1}}
style={{fontSize:"40px",marginBottom:"20px"}}
>

Hi, I am Beski DM <br/>

Digital Marketing Executive

</motion.h1>

<motion.p
initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:0.5}}
style={{maxWidth:"600px",fontSize:"18px"}}
>



</motion.p>

</section>

)

}

export default Home