const nodes = document.querySelectorAll(".node");

let angle = 0;

function animate() {

    angle += 0.01;

    nodes.forEach((node,index)=>{

        const a = angle + index * Math.PI/2;

        const radius = 120;

        const x = Math.cos(a) * radius;
        const y = Math.sin(a) * radius;

        node.style.left =
        160 + x - 17 + "px";

        node.style.top =
        160 + y - 17 + "px";
    });

    requestAnimationFrame(animate);
}
window.addEventListener("load",()=>{

    setTimeout(()=>{

        document.getElementById("loader").style.display="none";

        document.getElementById("main-content").style.display="block";

    },4000); // 4 seconds

});

animate();