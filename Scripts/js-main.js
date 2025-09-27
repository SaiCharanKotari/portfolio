const bios=[
  {
  id:0,
  bio:`
            <pre> 
  I’m Sai Charan Kotari, a B.Tech CSE (AI & Robotics) student at VIT Chennai.
  
  I focus on building full-stack development and web applications.
  
  With skills in Java, Python, React, Node.js, and MongoDB, I’ve built platforms 
  
  like a student networking app and an e-commerce site, focusing on responsive 
  
  design and efficient backend systems.
        </pre>
      `
  },{
    id:1,
    bio:`
            <pre> 
  I’m Sai Charan Kotari, a B.Tech CSE (AI & Robotics) student at VIT Chennai.

  My work explores about robotics and intelligent systems.

  With training in ROS1,2, navigation, and manipulation, I’ve worked on robotics 

  fundamentals and system  modeling, and I have handfull Experiance on 

  Sensons and Actuators with basic projects implementation.
      </pre>
    `
  },{
    id:2,
    bio:`
            <pre> 
  I’m Sai Charan Kotari, a B.Tech CSE (AI & Robotics) student at VIT Chennai.

  I enjoy working with artificial intelligence and 3D modeling and game design.

  With skills in Blender, Unity and AI tools, I’ve built interactive 

  3D games , experiance in 3d piplines like Noesis, Ninja Ripper and 

  used llm's and api in my Ai projects.
      </pre>
    `    
}];

let out='';
const Video=document.getElementById('bg-video');
document.querySelectorAll('.js-theme-change')
  .forEach(radio => {
    radio.addEventListener('change',()=>{
        const theme=radio.dataset.theme;
        out=`<source src="../videos/video${theme}.mp4" type="video/mp4">`;
        Video.innerHTML=out;
        Video.load();
    });
  });

document.querySelectorAll('.js-click')
  .forEach(event=>{
    let bioreq=``;
    event.addEventListener('click',()=>{
      let bioneed= parseInt(event.dataset.bio);
      bios.forEach(bioid =>{
        if(bioid.id===bioneed){
          bioreq=bioid.bio;
        }
      });
      document.querySelector('.js-bio')
        .innerHTML=bioreq;
    });
  });

