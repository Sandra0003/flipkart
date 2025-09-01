
let sort = document.getElementById("sort")
let container = document.getElementById("container")


  function drawStar(ctx, fillRatio) {
    ctx.clearRect(0, 0, 48, 48);

    ctx.beginPath();
    ctx.moveTo(24, 0);
    for (let i = 1; i < 10; i++) {
      const angle = i * Math.PI / 5;
      const radius = i % 2 === 0 ? 24 : 10;
      ctx.lineTo(24 + radius * Math.sin(angle), 24 - radius * Math.cos(angle));
    }
    ctx.closePath();

    // Gray background star
    ctx.fillStyle = 'green';
    ctx.fill();

    // Yellow fill based on ratio
    if (fillRatio > 0) {
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#ffc107';
      ctx.fillRect(0, 0, 48 * fillRatio, 48);
      ctx.restore();
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    // Loop through each .rating container
    document.querySelectorAll('.rating').forEach(ratingContainer => {
      const rating = parseFloat(ratingContainer.dataset.rating) || 0;
      const canvases = ratingContainer.querySelectorAll('.star');

      canvases.forEach((canvas, index) => {
        const ctx = canvas.getContext('2d');
        const starValue = index + 1;
        let fillRatio = 0;

        if (rating >= starValue) {
          fillRatio = 1;
        } else if (rating > index && rating < starValue) {
          fillRatio = rating - index;
        }

        drawStar(ctx, fillRatio);
      });
    });
  });





let mobiles = [
    {  
        sort:'relavance',
        img:"https://rukminim1.flixcart.com/image/96/120/xif0q/mobile/j/a/b/-original-imah83eztbdcsknu.jpeg?q=80&crop=false 1x, https://rukminim1.flixcart.com/image/192/240/xif0q/mobile/j/a/b/-original-imah83eztbdcsknu.jpeg?q=60&crop=false 2x, ",
        name:"MOTOROLA g05 (Forest Green, 64 GB)",
        discount1:"30%",
        actualPrice:"9,999",
        offerPrice:"6,999",
        womimg:"assets/wowimg.png",
        offerdetprice:"6,649 ",
        bankoffer:"with Bank offer", 
        warrenty:"1 year warranty by MOTOROLA "
    },
    {
        sort:'nearest',
        img:"https://rukminim1.flixcart.com/image/96/120/xif0q/mobile/j/a/b/-original-imah83eztbdcsknu.jpeg?q=80&crop=false 1x, https://rukminim1.flixcart.com/image/192/240/xif0q/mobile/j/a/b/-original-imah83eztbdcsknu.jpeg?q=60&crop=false 2x, ",
        name:"MOTOROLA g05 (Forest Green, 64 GB)",
        discount1:"30%",
        actualPrice:"9,999",
        offerPrice:"6,999",
        womimg:"assets/wowimg.png",
        offerdetprice:"6,649 with Bank offer",
        warrenty:"1 year warranty by MOTOROLA "
    },
     {
         sort:'relavance',
        img:"https://rukminim1.flixcart.com/image/96/120/xif0q/mobile/r/5/z/-original-imahawgarmg5f8ff.jpeg?q=80&crop=false 1x, https://rukminim1.flixcart.com/image/192/240/xif0q/mobile/r/5/z/-original-imahawgarmg5f8ff.jpeg?q=60&crop=false 2x, ",
        name:"POCO C71 (Cool Blue, 128 GB)",
        discount1:"30%",
        actualPrice:"9,999",
        offerPrice:"6,999",
        womimg:"assets/wowimg.png",
        offerdetprice:"6,649 with Bank offer",
        warrenty:"1 year warranty by POCO"
    },
     {
         sort:'nearest',
        img:"https://rukminim1.flixcart.com/image/96/120/xif0q/mobile/e/r/f/-original-imah56hkgehywn5b.jpeg?q=80&crop=false 1x, https://rukminim1.flixcart.com/image/192/240/xif0q/mobile/e/r/f/-original-imah56hkgehywn5b.jpeg?q=60&crop=false 2x, ",
        name:"Samsung Galaxy F05 (Twilight Blue, 64 GB)",
        discount1:"37%",
        actualPrice:"9,999",
        offerPrice:"6,249",
        womimg:"assets/wowimg.png",
        offerdetprice:"5,936 with Bank offer",
        
        warrenty:"1 year warranty by Samsung"
    },
     {
        sort:'relavance',
        img:"https://rukminim1.flixcart.com/image/96/120/xif0q/mobile/h/g/o/-original-imahb56zdk5ybj9r.jpeg?q=80&crop=false 1x, https://rukminim1.flixcart.com/image/192/240/xif0q/mobile/h/g/o/-original-imahb56zdk5ybj9r.jpeg?q=60&crop=false 2x, ",
        name:"POCO C71 (Power Black, 128 GB)",
        discount1:"25%",
        actualPrice:"9,999",
        offerPrice:"7,499",
        womimg:"assets/wowimg.png",
        offerdetprice:"7,124 with Bank offer",
        
        warrenty:"1 year warranty by REDMI "
    },
     {
        sort:'relavance',
        img:"https://rukminim1.flixcart.com/image/96/120/xif0q/mobile/h/g/o/-original-imahb56zdk5ybj9r.jpeg?q=80&crop=false 1x, https://rukminim1.flixcart.com/image/192/240/xif0q/mobile/h/g/o/-original-imahb56zdk5ybj9r.jpeg?q=60&crop=false 2x, ",
        name:"POCO C71 (Power Black, 128 GB)",
        discount1:"25%",
        actualPrice:"9,999",
        offerPrice:"7,499",
        womimg:"assets/wowimg.png",
        offerdetprice:"7,124 with Bank offer",
        
        warrenty:"1 year warranty by REDMI "
    }
    
    
    
]
const phone1 = document.getElementById("phone")
const phoneList=document.querySelectorAll(".phoneList")

const display=()=>{
    for(let i of mobiles){
        const maindiv =phone1.cloneNode(true)

        maindiv.querySelector("img").src=i.img
        maindiv.querySelector(".phoneName").innerText =i.name
        maindiv.querySelector(".percentage").innerText =  i.discount1
        maindiv.querySelector(".actualPrice").innerText= "₹" + i.actualPrice
        maindiv.querySelector(".offerPrice").innerText ="₹" + i.offerPrice
        maindiv.querySelector(".offerdetprice").innerText = "₹" +i.offerdetprice
        maindiv.querySelector(".warrenty").innerText =i.warrenty
        container.appendChild(maindiv)

       
        phone1.remove()


}
       


}
display()
                             




sort.addEventListener("click",()=>{
    document.getElementById("sortBelow").style.display="block"

    
})
function sortby(value){
    let elements =document.querySelectorAll(".phoneList")
    console.log(elements)
    elements.forEach((element)=>{
        if(value == 'nearest'){
            element.classList.remove("hide")
        }
        
    })

   

}





  